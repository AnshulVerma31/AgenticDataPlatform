"""Application configuration."""

import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent.parent
DATA_DIR = BASE_DIR / "data"
SEMANTIC_DIR = BASE_DIR.parent / "semantic_layer"
KPI_DIR = BASE_DIR.parent / "kpis"

DATA_DIR.mkdir(exist_ok=True)
KPI_DIR.mkdir(exist_ok=True)

ANTHROPIC_API_KEY = os.getenv("ANTHROPIC_API_KEY", "")
ACTIVE_TEMPLATE = os.getenv("GSTACK_ACTIVE_TEMPLATE", "retail_banking")
CLAUDE_MODEL = os.getenv("GSTACK_CLAUDE_MODEL", "claude-sonnet-4-20250514")

DB_PATH = str(DATA_DIR / "gstack.duckdb")
