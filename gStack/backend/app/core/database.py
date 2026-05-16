"""DuckDB connection management."""

import re
import duckdb
import structlog
from app.core.config import DB_PATH

logger = structlog.get_logger()

_conn: duckdb.DuckDBPyConnection | None = None

IDENTIFIER_RE = re.compile(r"^[a-zA-Z_][a-zA-Z0-9_]*$")


def validate_identifier(name: str) -> str:
    """Validate SQL identifier to prevent injection."""
    if not IDENTIFIER_RE.match(name):
        raise ValueError(f"Invalid identifier: {name!r}")
    return name


def get_db() -> duckdb.DuckDBPyConnection:
    """Get or create the DuckDB connection."""
    global _conn
    if _conn is None:
        _conn = duckdb.connect(DB_PATH)
        _conn.execute("CREATE SCHEMA IF NOT EXISTS main")
        _conn.execute("CREATE SCHEMA IF NOT EXISTS silver")
        _conn.execute("CREATE SCHEMA IF NOT EXISTS gold")
        _conn.execute("CREATE SCHEMA IF NOT EXISTS _audit")
        logger.info("duckdb_connected", path=DB_PATH)
    return _conn


def close_db():
    """Close the DuckDB connection."""
    global _conn
    if _conn is not None:
        _conn.close()
        _conn = None
