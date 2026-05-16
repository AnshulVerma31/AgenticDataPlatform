"""Command Center read endpoints — Pipelines, Models, Contracts, etc."""

from fastapi import APIRouter
from app.core.database import get_db

router = APIRouter()


@router.get("/pipelines")
def list_pipelines():
    """List data pipelines."""
    return {
        "pipelines": [
            {"id": "pl-001", "name": "KYC Ingest → Conform", "status": "healthy", "last_run": "2026-05-16T08:00:00", "schedule": "daily 06:00", "stage": "raw→silver"},
            {"id": "pl-002", "name": "Settlement Validation", "status": "healthy", "last_run": "2026-05-16T08:05:00", "schedule": "every 5min", "stage": "raw→silver"},
            {"id": "pl-003", "name": "Market Data Filter", "status": "healthy", "last_run": "2026-05-16T08:01:00", "schedule": "every 60s", "stage": "raw→silver"},
            {"id": "pl-004", "name": "Settlement Health Rollup", "status": "healthy", "last_run": "2026-05-16T08:10:00", "schedule": "every 15min", "stage": "silver→gold"},
            {"id": "pl-005", "name": "KYC Compliance Aggregate", "status": "warning", "last_run": "2026-05-16T07:55:00", "schedule": "daily 07:00", "stage": "silver→gold"},
            {"id": "pl-006", "name": "Market Risk Calc", "status": "healthy", "last_run": "2026-05-16T08:02:00", "schedule": "every 5min", "stage": "silver→gold"},
        ]
    }


@router.get("/models")
def list_models():
    """List ML/analytical models."""
    return {
        "models": [
            {"id": "mdl-001", "name": "Settlement Failure Predictor", "version": "v2.3", "status": "production", "accuracy": 0.94, "last_retrained": "2026-05-10", "drift_score": 0.02},
            {"id": "mdl-002", "name": "KYC Risk Scorer", "version": "v1.8", "status": "production", "accuracy": 0.91, "last_retrained": "2026-05-12", "drift_score": 0.05},
            {"id": "mdl-003", "name": "FX Anomaly Detector", "version": "v3.1", "status": "staging", "accuracy": 0.88, "last_retrained": "2026-05-15", "drift_score": 0.01},
            {"id": "mdl-004", "name": "Counterparty Clustering", "version": "v1.2", "status": "production", "accuracy": 0.86, "last_retrained": "2026-05-08", "drift_score": 0.08},
        ]
    }


@router.get("/contracts")
def list_contracts():
    """List data governance contracts."""
    return {
        "contracts": [
            {"id": "ctr-001", "name": "KYC Freshness SLA", "status": "active", "rule_id": "kyc_freshness", "owner": "Compliance", "last_checked": "2026-05-16T08:00:00", "violations": 0},
            {"id": "ctr-002", "name": "T+2 Settlement Window", "status": "active", "rule_id": "settlement_t2_window", "owner": "Trading Ops", "last_checked": "2026-05-16T08:05:00", "violations": 3},
            {"id": "ctr-003", "name": "PII Redaction (GDPR)", "status": "active", "rule_id": "pii_redaction", "owner": "DPO", "last_checked": "2026-05-16T08:00:00", "violations": 0},
            {"id": "ctr-004", "name": "Market Data Freshness", "status": "warning", "rule_id": "market_data_freshness", "owner": "Market Risk", "last_checked": "2026-05-16T08:01:00", "violations": 12},
            {"id": "ctr-005", "name": "Settlement Amount Bounds", "status": "active", "rule_id": "settlement_amount_threshold", "owner": "Compliance", "last_checked": "2026-05-16T08:05:00", "violations": 1},
        ]
    }


@router.get("/incidents")
def list_incidents():
    """List recent incidents."""
    db = get_db()
    try:
        actions = db.execute(
            "SELECT * FROM _audit.agent_actions ORDER BY created_at DESC LIMIT 20"
        ).fetchall()
        cols = ["action_id", "agent_name", "action_type", "target_table", "details", "branch_name", "created_at"]
        return {"incidents": [dict(zip(cols, row)) for row in actions]}
    except Exception:
        return {"incidents": []}


@router.get("/audit")
def audit_trail(limit: int = 50):
    """Full audit trail."""
    db = get_db()
    try:
        actions = db.execute(
            f"SELECT * FROM _audit.agent_actions ORDER BY created_at DESC LIMIT {int(limit)}"
        ).fetchall()
        cols = ["action_id", "agent_name", "action_type", "target_table", "details", "branch_name", "created_at"]
        return {"actions": [dict(zip(cols, [_serialize_val(v) for v in row])) for row in actions], "total": len(actions)}
    except Exception:
        return {"actions": [], "total": 0}


def _serialize_val(v):
    if v is None:
        return None
    if hasattr(v, "isoformat"):
        return v.isoformat()
    return v


@router.get("/agents")
def list_agents():
    """List autonomous agents."""
    return {
        "agents": [
            {"id": "quality_agent", "name": "Quality Agent", "status": "idle", "color": "amber", "last_action": "Validated 2500 KYC records", "actions_today": 42},
            {"id": "pipeline_agent", "name": "Pipeline Agent", "status": "idle", "color": "indigo", "last_action": "Rebuilt silver layer", "actions_today": 18},
            {"id": "governance_agent", "name": "Governance Agent", "status": "idle", "color": "indigo", "last_action": "Checked PII redaction", "actions_today": 6},
            {"id": "supervisor_agent", "name": "Supervisor Agent", "status": "watching", "color": "emerald", "last_action": "Approved branch merge", "actions_today": 3},
        ]
    }
