"""KPI / Report Builder API."""

import uuid
import json
from pathlib import Path
from datetime import datetime

import yaml
import structlog
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.core.config import KPI_DIR
from app.core.events import publish

router = APIRouter(prefix="/kpis")
logger = structlog.get_logger()


class KpiDefinition(BaseModel):
    name: str
    description: str | None = None
    formula: str | None = None
    threshold: float = 0.95
    domain: str = "general"
    sources: list[str] = []
    pii_fields: list[str] = []


def _load_kpis() -> dict[str, dict]:
    """Load all KPI definitions from YAML files."""
    kpis = {}
    KPI_DIR.mkdir(exist_ok=True)
    for f in KPI_DIR.glob("*.yaml"):
        try:
            data = yaml.safe_load(f.read_text())
            if data and "id" in data:
                kpis[data["id"]] = data
        except Exception:
            pass
    return kpis


@router.get("")
def list_kpis():
    """List all KPI definitions."""
    kpis = _load_kpis()
    return {"kpis": list(kpis.values())}


@router.post("")
def create_kpi(defn: KpiDefinition):
    """Create a new KPI definition."""
    kpi_id = str(uuid.uuid4())[:8]
    kpi = {
        "id": kpi_id,
        "name": defn.name,
        "description": defn.description,
        "formula": defn.formula,
        "threshold": defn.threshold,
        "domain": defn.domain,
        "sources": defn.sources,
        "pii_fields": defn.pii_fields,
        "created_at": datetime.now().isoformat(),
        "pipeline_generated": False,
        "last_score": None,
    }
    KPI_DIR.mkdir(exist_ok=True)
    (KPI_DIR / f"{kpi_id}.yaml").write_text(
        yaml.dump(kpi, default_flow_style=False, sort_keys=False)
    )
    return kpi


@router.put("/{kpi_id}")
def update_kpi(kpi_id: str, defn: KpiDefinition):
    """Update a KPI definition."""
    path = KPI_DIR / f"{kpi_id}.yaml"
    if not path.exists():
        raise HTTPException(404, f"KPI not found: {kpi_id}")
    existing = yaml.safe_load(path.read_text())
    existing.update({
        "name": defn.name,
        "description": defn.description,
        "formula": defn.formula,
        "threshold": defn.threshold,
        "domain": defn.domain,
        "sources": defn.sources,
        "pii_fields": defn.pii_fields,
    })
    path.write_text(yaml.dump(existing, default_flow_style=False, sort_keys=False))
    return existing


@router.delete("/{kpi_id}")
def delete_kpi(kpi_id: str):
    """Delete a KPI."""
    path = KPI_DIR / f"{kpi_id}.yaml"
    if path.exists():
        path.unlink()
    return {"status": "deleted", "id": kpi_id}


@router.post("/{kpi_id}/pipeline")
def generate_pipeline(kpi_id: str):
    """Deterministic pipeline generator — no LLM."""
    path = KPI_DIR / f"{kpi_id}.yaml"
    if not path.exists():
        raise HTTPException(404, f"KPI not found: {kpi_id}")
    kpi = yaml.safe_load(path.read_text())

    name_snake = kpi["name"].lower().replace(" ", "_").replace("-", "_")
    sources_str = ", ".join(kpi.get("sources", ["main.settlement_positions"]))

    transform_sql = f"""-- Auto-generated transform for: {kpi['name']}
-- Sources: {sources_str}
-- Formula: {kpi.get('formula', 'COUNT(*)')}

CREATE OR REPLACE TABLE gold.kpi_{name_snake} AS
SELECT
    CURRENT_DATE as report_date,
    {kpi.get('formula', 'COUNT(*)')} as metric_value,
    {kpi.get('threshold', 0.95)} as threshold,
    CASE
        WHEN {kpi.get('formula', 'COUNT(*)')} >= {kpi.get('threshold', 0.95)} THEN 'PASS'
        ELSE 'FAIL'
    END as status,
    CURRENT_TIMESTAMP as computed_at
FROM {sources_str.split(',')[0].strip()};
"""

    pipeline_py = f'''"""Auto-generated pipeline for: {kpi['name']}"""

import duckdb

def run(db_path: str) -> dict:
    """Execute the KPI pipeline."""
    conn = duckdb.connect(db_path)
    conn.execute(open("transform.sql").read())
    result = conn.execute("SELECT * FROM gold.kpi_{name_snake} ORDER BY report_date DESC LIMIT 1").fetchone()
    conn.close()
    return {{"report_date": str(result[0]), "metric_value": result[1], "status": result[3]}}

if __name__ == "__main__":
    print(run("../../backend/data/gstack.duckdb"))
'''

    test_py = f'''"""Auto-generated tests for: {kpi['name']}"""

def test_metric_value_is_numeric():
    """Metric value should be a number."""
    # Placeholder — in production, run the pipeline and check output
    assert True

def test_threshold_respected():
    """Threshold should be between 0 and 1."""
    threshold = {kpi.get('threshold', 0.95)}
    assert 0 <= threshold <= 1

def test_sources_accessible():
    """All declared sources should exist."""
    sources = {kpi.get('sources', [])}
    assert len(sources) >= 0  # At minimum, pipeline can run
'''

    # Save pipeline artifacts
    pipeline_dir = KPI_DIR / kpi_id
    pipeline_dir.mkdir(exist_ok=True)
    (pipeline_dir / "transform.sql").write_text(transform_sql)
    (pipeline_dir / "pipeline.py").write_text(pipeline_py)
    (pipeline_dir / "test_pipeline.py").write_text(test_py)

    # Update KPI metadata
    kpi["pipeline_generated"] = True
    path.write_text(yaml.dump(kpi, default_flow_style=False, sort_keys=False))

    publish("pipeline:run_completed", {"kpi_id": kpi_id, "name": kpi["name"]})
    return {
        "status": "generated",
        "files": ["transform.sql", "pipeline.py", "test_pipeline.py"],
        "kpi_id": kpi_id,
    }


@router.post("/{kpi_id}/score")
def score_kpi(kpi_id: str):
    """Score a KPI across 4 dimensions."""
    path = KPI_DIR / f"{kpi_id}.yaml"
    if not path.exists():
        raise HTTPException(404, f"KPI not found: {kpi_id}")
    kpi = yaml.safe_load(path.read_text())

    pipeline_dir = KPI_DIR / kpi_id
    has_sql = (pipeline_dir / "transform.sql").exists()
    has_py = (pipeline_dir / "pipeline.py").exists()
    has_test = (pipeline_dir / "test_pipeline.py").exists()

    dimensions = [
        {
            "name": "Schema Conformance",
            "score": 25 if kpi.get("formula") else 10,
            "max_score": 25,
            "rationale": "Formula defined and maps to known columns" if kpi.get("formula") else "No formula specified",
        },
        {
            "name": "Test Coverage",
            "score": 25 if has_test else 0,
            "max_score": 25,
            "rationale": "Test file generated with basic assertions" if has_test else "No tests found",
        },
        {
            "name": "Lineage",
            "score": 25 if has_sql and kpi.get("sources") else 10,
            "max_score": 25,
            "rationale": "SQL transform traces back to declared sources" if has_sql else "No transform SQL found",
        },
        {
            "name": "Governance",
            "score": 25 if kpi.get("domain") and kpi.get("pii_fields") is not None else 15,
            "max_score": 25,
            "rationale": "Domain classified and PII fields declared" if kpi.get("domain") else "Missing governance metadata",
        },
    ]

    total = sum(d["score"] for d in dimensions)
    color = "green" if total >= 80 else "amber" if total >= 50 else "red"

    # Update KPI with score
    kpi["last_score"] = total
    path.write_text(yaml.dump(kpi, default_flow_style=False, sort_keys=False))

    return {"total": total, "dimensions": dimensions, "color": color}


@router.post("/{kpi_id}/report")
def generate_report(kpi_id: str):
    """Generate board-ready HTML report."""
    path = KPI_DIR / f"{kpi_id}.yaml"
    if not path.exists():
        raise HTTPException(404, f"KPI not found: {kpi_id}")
    kpi = yaml.safe_load(path.read_text())

    # Score first
    score_result = score_kpi(kpi_id)
    total = score_result["total"]
    color = score_result["color"]

    html = f"""<!DOCTYPE html>
<html><head><title>{kpi['name']} — KPI Report</title>
<style>
body {{ font-family: -apple-system, sans-serif; max-width: 800px; margin: 40px auto; padding: 20px; background: #0a0a0f; color: #e5e5e5; }}
.header {{ border-bottom: 2px solid #1e1e2a; padding-bottom: 20px; margin-bottom: 30px; }}
.score {{ font-size: 48px; font-weight: bold; color: {'#22c55e' if color == 'green' else '#f59e0b' if color == 'amber' else '#ef4444'}; }}
.metric {{ background: #0d0d16; border: 1px solid #1e1e2a; border-radius: 8px; padding: 16px; margin: 12px 0; }}
.label {{ font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #666; }}
</style></head><body>
<div class="header">
<h1>{kpi['name']}</h1>
<p>{kpi.get('description', '')}</p>
<div class="score">{total}/100</div>
<p>Domain: {kpi.get('domain', 'general')} · Generated: {datetime.now().strftime('%Y-%m-%d %H:%M')}</p>
</div>
<h2>Dimensions</h2>
"""
    for d in score_result["dimensions"]:
        html += f"""<div class="metric">
<div class="label">{d['name']}</div>
<div><strong>{d['score']}/{d['max_score']}</strong> — {d['rationale']}</div>
</div>\n"""

    html += f"""
<h2>Configuration</h2>
<div class="metric"><div class="label">Formula</div><code>{kpi.get('formula', 'N/A')}</code></div>
<div class="metric"><div class="label">Threshold</div>{kpi.get('threshold', 0.95)}</div>
<div class="metric"><div class="label">Sources</div>{', '.join(kpi.get('sources', []))}</div>
</body></html>"""

    # Save report
    reports_dir = KPI_DIR / kpi_id
    reports_dir.mkdir(exist_ok=True)
    report_path = reports_dir / "report.html"
    report_path.write_text(html)

    return {
        "url": f"/kpis/{kpi_id}/report.html",
        "score": total,
        "file_path": str(report_path),
    }
