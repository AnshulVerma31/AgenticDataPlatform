"""FastAPI application entry point."""

from contextlib import asynccontextmanager

import structlog
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.database import get_db, close_db
from app.data.seed import seed_if_needed
from app.api.health import router as health_router
from app.api.events import router as events_router
from app.api.stages import router as stages_router
from app.api.semantic import router as semantic_router
from app.api.kpis import router as kpis_router
from app.api.demo import router as demo_router
from app.api.command_center import router as command_center_router

structlog.configure(
    processors=[
        structlog.stdlib.add_log_level,
        structlog.dev.ConsoleRenderer(),
    ]
)
logger = structlog.get_logger()


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup/shutdown lifecycle."""
    logger.info("startup_begin")
    db = get_db()
    seed_if_needed(db)
    logger.info("startup_complete")
    yield
    close_db()
    logger.info("shutdown_complete")


app = FastAPI(title="AgenticDataPlatform", version="0.1.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router, prefix="/api")
app.include_router(events_router, prefix="/api")
app.include_router(stages_router, prefix="/api")
app.include_router(semantic_router, prefix="/api")
app.include_router(kpis_router, prefix="/api")
app.include_router(demo_router, prefix="/api")
app.include_router(command_center_router, prefix="/api")
