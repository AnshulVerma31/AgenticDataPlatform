"""Medallion stages API — raw/silver/gold CRUD + operations."""

import random
import uuid
from typing import Any

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.core.database import get_db, validate_identifier
from app.core.events import publish

router = APIRouter(prefix="/stages")

# Stage metadata
STAGE_META = {
    "raw": {
        "label": "Raw",
        "schema": "main",
        "tables": [
            {"label": "KYC Records", "schema_name": "kyc_excel_data", "source": "Spreadsheet Import", "description": "KYC records imported from Ops-managed Excel sheet", "icon": "FileSpreadsheet", "editable": True, "pk": "customer_id"},
            {"label": "Settlement Positions", "schema_name": "settlement_positions", "source": "Core Banking", "description": "Operational transaction & settlement positions from core banking system", "icon": "Building2", "editable": True, "pk": "position_id"},
            {"label": "Market Data", "schema_name": "mock_api_snapshot", "source": "Market Data Feed", "description": "FX rates and market observations from external API feeds", "icon": "TrendingUp", "editable": True, "pk": "record_id"},
        ],
    },
    "silver": {
        "label": "Silver",
        "schema": "silver",
        "tables": [
            {"label": "Customers Conformed", "schema_name": "customers_conformed", "source": "Derived", "description": "Cleansed and deduplicated customer records with standardised nationality codes", "icon": "Users", "editable": False, "pk": "customer_id"},
            {"label": "Validated Positions", "schema_name": "validated_positions", "source": "Derived", "description": "Settlement positions with T+2 compliance flag and null filtering", "icon": "CheckCircle", "editable": False, "pk": "position_id"},
            {"label": "Market Reference", "schema_name": "market_reference", "source": "Derived", "description": "Filtered market data excluding suspect quality observations", "icon": "Database", "editable": False, "pk": "record_id"},
        ],
    },
    "gold": {
        "label": "Gold",
        "schema": "gold",
        "tables": [
            {"label": "Settlement Health", "schema_name": "settlement_health_daily", "source": "Derived", "description": "Daily settlement rate aggregates with pass/fail/pending breakdown", "icon": "BarChart3", "editable": False, "pk": "report_date"},
            {"label": "KYC Compliance", "schema_name": "kyc_compliance", "source": "Derived", "description": "Customer compliance metrics grouped by risk rating and KYC status", "icon": "Shield", "editable": False, "pk": "risk_rating"},
            {"label": "Market Risk", "schema_name": "market_risk", "source": "Derived", "description": "FX pair risk metrics including spreads, volumes, and price ranges", "icon": "AlertTriangle", "editable": False, "pk": "fx_pair"},
        ],
    },
}

# In-memory snapshot for diff tracking
_snapshot: dict[str, dict[str, list[dict]]] = {}


@router.get("/overview")
def stages_overview():
    """Return the 3-stage medallion overview with row counts."""
    db = get_db()
    stages = []
    for stage_key in ["raw", "silver", "gold"]:
        meta = STAGE_META[stage_key]
        schema = meta["schema"]
        tables = []
        for t in meta["tables"]:
            tname = validate_identifier(t["schema_name"])
            sname = validate_identifier(schema)
            try:
                count = db.execute(f"SELECT COUNT(*) FROM {sname}.{tname}").fetchone()[0]
            except Exception:
                count = 0
            tables.append({**t, "row_count": count})
        stages.append({"key": stage_key, "label": meta["label"], "tables": tables})
    return {"stages": stages}


@router.get("/{stage}/{table}")
def get_table_data(stage: str, table: str, limit: int = 50, offset: int = 0):
    """Get paginated table rows."""
    if stage not in STAGE_META:
        raise HTTPException(404, f"Unknown stage: {stage}")
    meta = STAGE_META[stage]
    valid_tables = [t["schema_name"] for t in meta["tables"]]
    if table not in valid_tables:
        raise HTTPException(404, f"Unknown table: {table}")

    schema = validate_identifier(meta["schema"])
    tname = validate_identifier(table)
    db = get_db()

    total = db.execute(f"SELECT COUNT(*) FROM {schema}.{tname}").fetchone()[0]
    cols = db.execute(f"SELECT column_name FROM information_schema.columns WHERE table_schema='{schema}' AND table_name='{tname}' ORDER BY ordinal_position").fetchall()
    col_names = [c[0] for c in cols]

    rows = db.execute(f"SELECT * FROM {schema}.{tname} LIMIT {int(limit)} OFFSET {int(offset)}").fetchall()
    return {
        "stage": stage,
        "table": table,
        "schema": schema,
        "columns": col_names,
        "rows": [dict(zip(col_names, [_serialize(v) for v in row])) for row in rows],
        "total": total,
        "limit": limit,
        "offset": offset,
    }


class CellEdit(BaseModel):
    pk_value: str
    column: str
    value: Any


@router.patch("/{stage}/{table}")
def edit_cell(stage: str, table: str, edit: CellEdit):
    """Edit a raw table cell."""
    if stage != "raw":
        raise HTTPException(400, "Only raw tables are editable")
    meta = STAGE_META["raw"]
    table_meta = next((t for t in meta["tables"] if t["schema_name"] == table), None)
    if not table_meta:
        raise HTTPException(404, f"Unknown table: {table}")

    schema = validate_identifier(meta["schema"])
    tname = validate_identifier(table)
    col = validate_identifier(edit.column)
    pk = validate_identifier(table_meta["pk"])

    db = get_db()
    db.execute(f"UPDATE {schema}.{tname} SET {col} = ? WHERE {pk} = ?", [edit.value, edit.pk_value])

    publish("agent:acting", {"action": "cell_edit", "table": table, "pk": edit.pk_value, "column": col})
    return {"status": "updated", "table": table, "pk": edit.pk_value}


@router.post("/snapshot")
def take_snapshot():
    """Capture current state for diffing."""
    global _snapshot
    db = get_db()
    _snapshot = {}
    for stage_key, meta in STAGE_META.items():
        _snapshot[stage_key] = {}
        schema = meta["schema"]
        for t in meta["tables"]:
            tname = t["schema_name"]
            try:
                rows = db.execute(f"SELECT * FROM {validate_identifier(schema)}.{validate_identifier(tname)}").fetchall()
                cols = db.execute(f"SELECT column_name FROM information_schema.columns WHERE table_schema='{schema}' AND table_name='{tname}' ORDER BY ordinal_position").fetchall()
                col_names = [c[0] for c in cols]
                _snapshot[stage_key][tname] = [dict(zip(col_names, [_serialize(v) for v in r])) for r in rows]
            except Exception:
                _snapshot[stage_key][tname] = []

    publish("system:snapshot", {"status": "captured"})
    return {"status": "snapshot_captured"}


class DisruptionRequest(BaseModel):
    kind: str | None = None
    table: str | None = None
    rows_affected: int = 5


@router.post("/disrupt")
def disrupt(req: DisruptionRequest):
    """Manufacture an incident by mutating raw data."""
    db = get_db()
    kinds = ["status_flip", "null_injection", "value_corruption"]
    kind = req.kind or random.choice(kinds)
    table = req.table or "settlement_positions"

    if table not in ["settlement_positions", "kyc_excel_data", "mock_api_snapshot"]:
        raise HTTPException(400, "Invalid disruption target")

    tname = validate_identifier(table)
    affected_pks = []
    before_after = []

    if table == "settlement_positions" and kind == "status_flip":
        rows = db.execute(
            f"SELECT position_id, status FROM main.{tname} WHERE status='SETTLED' LIMIT {int(req.rows_affected)}"
        ).fetchall()
        for pid, old_status in rows:
            db.execute(f"UPDATE main.{tname} SET status='FAILED' WHERE position_id=?", [pid])
            affected_pks.append(pid)
            before_after.append({"pk": pid, "column": "status", "before": old_status, "after": "FAILED"})
    elif table == "kyc_excel_data" and kind == "null_injection":
        rows = db.execute(
            f"SELECT customer_id, full_name FROM main.{tname} WHERE full_name IS NOT NULL LIMIT {int(req.rows_affected)}"
        ).fetchall()
        for cid, old_name in rows:
            db.execute(f"UPDATE main.{tname} SET full_name=NULL WHERE customer_id=?", [cid])
            affected_pks.append(cid)
            before_after.append({"pk": cid, "column": "full_name", "before": old_name, "after": None})
    else:
        rows = db.execute(
            f"SELECT position_id, notional_amount FROM main.settlement_positions WHERE notional_amount > 0 LIMIT {int(req.rows_affected)}"
        ).fetchall()
        for pid, old_val in rows:
            new_val = -abs(float(old_val))
            db.execute(f"UPDATE main.settlement_positions SET notional_amount=? WHERE position_id=?", [new_val, pid])
            affected_pks.append(pid)
            before_after.append({"pk": pid, "column": "notional_amount", "before": float(old_val), "after": new_val})

    # Write to audit log
    import uuid as _uuid
    action_id = str(_uuid.uuid4())[:8]
    db.execute(
        "INSERT INTO _audit.agent_actions VALUES (?,?,?,?,?,?,CURRENT_TIMESTAMP)",
        [action_id, "quality_agent", "incident_detected", table, f"{kind}: {len(affected_pks)} rows", f"branch_{action_id}"]
    )
    db.execute(
        "INSERT INTO _audit.agent_actions VALUES (?,?,?,?,?,?,CURRENT_TIMESTAMP)",
        [str(_uuid.uuid4())[:8], "pipeline_agent", "branch_created", table, f"Isolation branch for {kind}", f"branch_{action_id}"]
    )

    publish("incident:detected", {"kind": kind, "table": table, "pks": affected_pks})
    return {
        "kind": kind,
        "table": table,
        "rows_affected": len(affected_pks),
        "pks": affected_pks,
        "before_after": before_after,
    }


@router.post("/rebuild")
def rebuild():
    """Re-materialise silver + gold from current raw."""
    import uuid as _uuid
    from app.data.seed import _build_silver, _build_gold
    db = get_db()

    publish("agent:acting", {"agent": "pipeline_agent", "action": "rebuild_silver"})
    _build_silver(db)
    publish("agent:acting", {"agent": "pipeline_agent", "action": "rebuild_gold"})
    _build_gold(db)

    # Audit entries
    db.execute(
        "INSERT INTO _audit.agent_actions VALUES (?,?,?,?,?,?,CURRENT_TIMESTAMP)",
        [str(_uuid.uuid4())[:8], "pipeline_agent", "rebuild", "silver+gold", "Re-materialised from raw", "main"]
    )
    db.execute(
        "INSERT INTO _audit.agent_actions VALUES (?,?,?,?,?,?,CURRENT_TIMESTAMP)",
        [str(_uuid.uuid4())[:8], "governance_agent", "validate", "all", "All contracts passed post-rebuild", "main"]
    )
    db.execute(
        "INSERT INTO _audit.agent_actions VALUES (?,?,?,?,?,?,CURRENT_TIMESTAMP)",
        [str(_uuid.uuid4())[:8], "supervisor_agent", "merge", "main", "Branch merged, incident resolved", "main"]
    )

    publish("agent:completed", {"agent": "governance_agent", "action": "validation_passed"})
    publish("branch:merged", {"action": "rebuild", "status": "complete"})
    return {"status": "rebuilt"}


@router.get("/diff")
def get_diff():
    """Per-table diff vs last snapshot."""
    if not _snapshot:
        return {"diffs": [], "has_snapshot": False}

    db = get_db()
    diffs = []
    for stage_key, meta in STAGE_META.items():
        schema = meta["schema"]
        for t in meta["tables"]:
            tname = t["schema_name"]
            snap = _snapshot.get(stage_key, {}).get(tname, [])
            if not snap:
                continue
            try:
                rows = db.execute(f"SELECT * FROM {validate_identifier(schema)}.{validate_identifier(tname)}").fetchall()
                cols = db.execute(f"SELECT column_name FROM information_schema.columns WHERE table_schema='{schema}' AND table_name='{tname}' ORDER BY ordinal_position").fetchall()
                col_names = [c[0] for c in cols]
                current = [dict(zip(col_names, [_serialize(v) for v in r])) for r in rows]
            except Exception:
                current = []

            pk_col = t["pk"]
            snap_map = {str(r.get(pk_col)): r for r in snap}
            curr_map = {str(r.get(pk_col)): r for r in current}

            added = len(set(curr_map.keys()) - set(snap_map.keys()))
            removed = len(set(snap_map.keys()) - set(curr_map.keys()))
            changed = 0
            for k in set(snap_map.keys()) & set(curr_map.keys()):
                if snap_map[k] != curr_map[k]:
                    changed += 1

            if added or removed or changed:
                diffs.append({
                    "stage": stage_key,
                    "table": tname,
                    "added": added,
                    "changed": changed,
                    "removed": removed,
                })

    return {"diffs": diffs, "has_snapshot": True}


def _serialize(v):
    """Serialize DuckDB values for JSON."""
    if v is None:
        return None
    if hasattr(v, "isoformat"):
        return v.isoformat()
    if isinstance(v, (int, float, str, bool)):
        return v
    return str(v)
