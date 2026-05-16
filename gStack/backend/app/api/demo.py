"""Demo reset endpoint."""

from fastapi import APIRouter
from app.core.database import get_db
from app.core.events import publish
from app.data.seed import reseed

router = APIRouter()


@router.post("/demo/reset")
def demo_reset():
    """Re-seed all data without losing the DuckDB file."""
    db = get_db()
    reseed(db)
    publish("system:reset", {"status": "complete"})
    return {"status": "reset_complete", "template": "retail_banking"}
