"""Seed DuckDB with retail_banking template data."""

import duckdb
import structlog
from faker import Faker
import random
from datetime import datetime, timedelta

logger = structlog.get_logger()
fake = Faker()
Faker.seed(42)
random.seed(42)


def seed_if_needed(db: duckdb.DuckDBPyConnection):
    """Seed tables if they don't exist yet."""
    tables = db.execute(
        "SELECT table_name FROM information_schema.tables WHERE table_schema='main'"
    ).fetchall()
    existing = {t[0] for t in tables}
    if "kyc_excel_data" in existing:
        logger.info("seed_skipped", reason="tables_exist")
        return
    logger.info("seed_begin")
    _seed_raw(db)
    _build_silver(db)
    _build_gold(db)
    _create_audit(db)
    logger.info("seed_complete")


def reseed(db: duckdb.DuckDBPyConnection):
    """Drop and re-seed all data."""
    for schema in ["gold", "silver", "main"]:
        tables = db.execute(
            f"SELECT table_name FROM information_schema.tables WHERE table_schema='{schema}'"
        ).fetchall()
        for (t,) in tables:
            db.execute(f"DROP TABLE IF EXISTS {schema}.{t}")
    _seed_raw(db)
    _build_silver(db)
    _build_gold(db)
    _create_audit(db)


def _seed_raw(db: duckdb.DuckDBPyConnection):
    """Seed 3 raw tables."""
    # KYC Excel Data — 2500 rows
    db.execute("""
        CREATE TABLE main.kyc_excel_data (
            customer_id VARCHAR PRIMARY KEY,
            full_name VARCHAR,
            date_of_birth DATE,
            nationality VARCHAR,
            risk_rating VARCHAR,
            kyc_status VARCHAR,
            last_verified_date DATE,
            pep_flag BOOLEAN,
            sanctions_flag BOOLEAN,
            source_system VARCHAR DEFAULT 'excel_import'
        )
    """)
    kyc_rows = []
    for i in range(2500):
        cid = f"CUS-{i+1:06d}"
        verified = fake.date_between(start_date="-180d", end_date="today")
        kyc_rows.append((
            cid,
            fake.name(),
            fake.date_of_birth(minimum_age=18, maximum_age=80),
            fake.country_code(),
            random.choice(["LOW", "MEDIUM", "HIGH"]),
            random.choice(["PASS", "PENDING", "FAIL"]),
            verified,
            random.random() < 0.02,
            random.random() < 0.005,
            "excel_import",
        ))
    db.executemany(
        "INSERT INTO main.kyc_excel_data VALUES (?,?,?,?,?,?,?,?,?,?)", kyc_rows
    )

    # Settlement Positions — 5000 rows
    db.execute("""
        CREATE TABLE main.settlement_positions (
            position_id VARCHAR PRIMARY KEY,
            trade_date DATE,
            settlement_date DATE,
            counterparty_id VARCHAR,
            instrument VARCHAR,
            currency VARCHAR,
            notional_amount DECIMAL(18,2),
            status VARCHAR,
            settlement_venue VARCHAR,
            source_system VARCHAR DEFAULT 'core_banking'
        )
    """)
    pos_rows = []
    currencies = ["USD", "EUR", "GBP", "JPY", "CHF"]
    statuses = ["PENDING", "SETTLED", "FAILED"]
    venues = ["DTCC", "Euroclear", "Clearstream", "CLS"]
    for i in range(5000):
        pid = f"POS-{i+1:06d}"
        trade_dt = fake.date_between(start_date="-30d", end_date="today")
        settle_dt = trade_dt + timedelta(days=2)
        pos_rows.append((
            pid,
            trade_dt,
            settle_dt,
            f"CUS-{random.randint(1, 2500):06d}",
            fake.lexify("????").upper(),
            random.choice(currencies),
            round(random.uniform(10000, 50000000), 2),
            random.choices(statuses, weights=[30, 60, 10])[0],
            random.choice(venues),
            "core_banking",
        ))
    db.executemany(
        "INSERT INTO main.settlement_positions VALUES (?,?,?,?,?,?,?,?,?,?)", pos_rows
    )

    # Mock API Snapshot — 1200 rows
    db.execute("""
        CREATE TABLE main.mock_api_snapshot (
            record_id VARCHAR PRIMARY KEY,
            snapshot_ts TIMESTAMP,
            fx_pair VARCHAR,
            bid_price DECIMAL(12,6),
            ask_price DECIMAL(12,6),
            mid_price DECIMAL(12,6),
            volume BIGINT,
            source VARCHAR,
            quality_flag VARCHAR,
            source_system VARCHAR DEFAULT 'market_data_feed'
        )
    """)
    api_rows = []
    fx_pairs = ["EUR/USD", "GBP/USD", "USD/JPY", "USD/CHF", "AUD/USD", "EUR/GBP"]
    for i in range(1200):
        rid = f"MKT-{i+1:06d}"
        mid = round(random.uniform(0.5, 150.0), 6)
        spread = mid * 0.001
        api_rows.append((
            rid,
            fake.date_time_between(start_date="-7d", end_date="now"),
            random.choice(fx_pairs),
            round(mid - spread, 6),
            round(mid + spread, 6),
            mid,
            random.randint(1000, 10000000),
            random.choice(["Bloomberg", "Reuters", "ICE"]),
            random.choices(["GOOD", "STALE", "SUSPECT"], weights=[85, 10, 5])[0],
            "market_data_feed",
        ))
    db.executemany(
        "INSERT INTO main.mock_api_snapshot VALUES (?,?,?,?,?,?,?,?,?,?)", api_rows
    )
    logger.info("raw_tables_seeded", kyc=2500, positions=5000, market=1200)


def _build_silver(db: duckdb.DuckDBPyConnection):
    """Build silver tables from raw."""
    db.execute("CREATE SCHEMA IF NOT EXISTS silver")

    db.execute("""
        CREATE OR REPLACE TABLE silver.customers_conformed AS
        SELECT
            customer_id,
            full_name,
            date_of_birth,
            UPPER(nationality) as nationality,
            risk_rating,
            kyc_status,
            last_verified_date,
            pep_flag,
            sanctions_flag,
            CURRENT_TIMESTAMP as conformed_at
        FROM main.kyc_excel_data
        WHERE customer_id IS NOT NULL
          AND full_name IS NOT NULL
    """)

    db.execute("""
        CREATE OR REPLACE TABLE silver.validated_positions AS
        SELECT
            position_id,
            trade_date,
            settlement_date,
            counterparty_id,
            instrument,
            currency,
            notional_amount,
            status,
            settlement_venue,
            CASE WHEN settlement_date <= trade_date + INTERVAL 2 DAY THEN true ELSE false END as t2_compliant,
            CURRENT_TIMESTAMP as validated_at
        FROM main.settlement_positions
        WHERE position_id IS NOT NULL
          AND notional_amount > 0
    """)

    db.execute("""
        CREATE OR REPLACE TABLE silver.market_reference AS
        SELECT
            record_id,
            snapshot_ts,
            fx_pair,
            bid_price,
            ask_price,
            mid_price,
            volume,
            source,
            quality_flag,
            CASE WHEN quality_flag = 'GOOD' THEN true ELSE false END as is_reliable,
            CURRENT_TIMESTAMP as processed_at
        FROM main.mock_api_snapshot
        WHERE quality_flag != 'SUSPECT'
    """)
    logger.info("silver_built")


def _build_gold(db: duckdb.DuckDBPyConnection):
    """Build gold aggregates from silver."""
    db.execute("CREATE SCHEMA IF NOT EXISTS gold")

    db.execute("""
        CREATE OR REPLACE TABLE gold.settlement_health_daily AS
        SELECT
            settlement_date as report_date,
            COUNT(*) as total_positions,
            SUM(CASE WHEN status = 'SETTLED' THEN 1 ELSE 0 END) as settled_count,
            SUM(CASE WHEN status = 'FAILED' THEN 1 ELSE 0 END) as failed_count,
            SUM(CASE WHEN status = 'PENDING' THEN 1 ELSE 0 END) as pending_count,
            ROUND(SUM(CASE WHEN status = 'SETTLED' THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2) as settlement_rate,
            SUM(notional_amount) as total_notional,
            CURRENT_TIMESTAMP as computed_at
        FROM silver.validated_positions
        GROUP BY settlement_date
    """)

    db.execute("""
        CREATE OR REPLACE TABLE gold.kyc_compliance AS
        SELECT
            risk_rating,
            kyc_status,
            COUNT(*) as customer_count,
            SUM(CASE WHEN last_verified_date >= CURRENT_DATE - INTERVAL 90 DAY THEN 1 ELSE 0 END) as fresh_count,
            ROUND(SUM(CASE WHEN last_verified_date >= CURRENT_DATE - INTERVAL 90 DAY THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2) as freshness_rate,
            SUM(CASE WHEN pep_flag THEN 1 ELSE 0 END) as pep_count,
            CURRENT_TIMESTAMP as computed_at
        FROM silver.customers_conformed
        GROUP BY risk_rating, kyc_status
    """)

    db.execute("""
        CREATE OR REPLACE TABLE gold.market_risk AS
        SELECT
            fx_pair,
            source,
            COUNT(*) as observation_count,
            AVG(mid_price) as avg_mid,
            MIN(mid_price) as min_mid,
            MAX(mid_price) as max_mid,
            AVG(ask_price - bid_price) as avg_spread,
            SUM(volume) as total_volume,
            CURRENT_TIMESTAMP as computed_at
        FROM silver.market_reference
        WHERE is_reliable = true
        GROUP BY fx_pair, source
    """)
    logger.info("gold_built")


def _create_audit(db: duckdb.DuckDBPyConnection):
    """Create the audit log table."""
    db.execute("CREATE SCHEMA IF NOT EXISTS _audit")
    db.execute("""
        CREATE TABLE IF NOT EXISTS _audit.agent_actions (
            action_id VARCHAR,
            agent_name VARCHAR,
            action_type VARCHAR,
            target_table VARCHAR,
            details VARCHAR,
            branch_name VARCHAR,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
