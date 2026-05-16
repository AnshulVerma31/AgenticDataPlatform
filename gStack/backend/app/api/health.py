"""Health check endpoint."""

from fastapi import APIRouter
from app.core.database import get_db
from app.core.config import ACTIVE_TEMPLATE

router = APIRouter()


@router.get("/health")
def health():
    db = get_db()
    try:
        tables = db.execute(
            "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema IN ('main','silver','gold')"
        ).fetchone()
        return {
            "status": "ok",
            "duckdb": "connected",
            "scenario_running": False,
            "active_template": ACTIVE_TEMPLATE,
            "tables": tables[0] if tables else 0,
        }
    except Exception as e:
        return {"status": "error", "duckdb": str(e)}
