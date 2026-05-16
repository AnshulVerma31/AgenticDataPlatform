"""Semantic layer API."""

import uuid
from pathlib import Path

import yaml
import structlog
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.core.config import SEMANTIC_DIR, ANTHROPIC_API_KEY, CLAUDE_MODEL
from app.core.events import publish

router = APIRouter(prefix="/semantic-layer")
logger = structlog.get_logger()

_cache: dict[str, dict] = {}


def _load_all():
    """Load all YAML sources from semantic_layer/ directory."""
    global _cache
    _cache = {}
    if not SEMANTIC_DIR.exists():
        return
    for f in sorted(SEMANTIC_DIR.glob("*.yaml")):
        try:
            data = yaml.safe_load(f.read_text())
            if data and "source" in data:
                _cache[data["source"]] = data
        except Exception as e:
            logger.warning("semantic_load_error", file=str(f), error=str(e))


# Load on import
_load_all()


@router.get("")
def list_sources():
    """Summary of all semantic sources."""
    if not _cache:
        _load_all()
    sources = []
    for key, data in _cache.items():
        tables = data.get("tables", [])
        sources.append({
            "source": key,
            "label": data.get("label", key),
            "description": data.get("description", ""),
            "table_count": len(tables),
            "has_rules": "rules" in data,
            "has_ontology": "concepts" in data,
        })
    return {"sources": sources}


# Register /models BEFORE /{source} to avoid route collision
@router.get("/models")
def aggregated_models():
    """Aggregated structured view for agents and the Models tab."""
    if not _cache:
        _load_all()

    entities_by_kind: dict[str, list] = {
        "master": [], "transactional": [], "reference": [], "derived": [], "external": []
    }
    all_relationships = []
    rules = []
    ontology = {"concepts": [], "taxonomies": []}

    for source_key, data in _cache.items():
        # Rules source
        if "rules" in data:
            rules = data["rules"]
            continue
        # Ontology source
        if "concepts" in data:
            ontology["concepts"] = data.get("concepts", [])
            ontology["taxonomies"] = data.get("taxonomies", [])
            continue
        # Data sources with tables
        if not data.get("tables"):
            continue
        for table in data["tables"]:
            kind = table.get("kind", "reference")
            columns = table.get("columns", {})
            pii_count = sum(1 for c in columns.values() if "pii" in c.get("tags", []))
            all_tags = set()
            for c in columns.values():
                all_tags.update(c.get("tags", []))

            entity = {
                "source": source_key,
                "table": table["name"],
                "kind": kind,
                "description": table.get("description", ""),
                "business_owner": table.get("business_owner", ""),
                "row_count_estimate": table.get("row_count_estimate", 0),
                "grain": table.get("grain", ""),
                "primary_key": table.get("primary_key", ""),
                "timestamp_column": table.get("timestamp_column", ""),
                "column_count": len(columns),
                "pii_count": pii_count,
                "tags": sorted(all_tags),
            }
            entities_by_kind.setdefault(kind, []).append(entity)

            for rel in table.get("relationships", []):
                all_relationships.append({
                    "from_source": source_key,
                    "from_table": table["name"],
                    "from_column": rel["from"],
                    "to": rel["to"],
                    "type": rel["type"],
                    "description": rel.get("description", ""),
                })

    entity_count = sum(len(v) for v in entities_by_kind.values())
    return {
        "entities_by_kind": entities_by_kind,
        "rules": rules,
        "ontology": ontology,
        "relationships": all_relationships,
        "summary": {
            "entity_count": entity_count,
            "rule_count": len(rules),
            "concept_count": len(ontology["concepts"]),
            "taxonomy_count": len(ontology["taxonomies"]),
            "relationship_count": len(all_relationships),
        },
    }


@router.get("/{source}")
def get_source(source: str):
    """Full source data."""
    if not _cache:
        _load_all()
    if source not in _cache:
        raise HTTPException(404, f"Source not found: {source}")
    return _cache[source]


@router.put("/{source}")
def update_source(source: str, body: dict):
    """Overwrite a source on disk and refresh cache."""
    file_path = SEMANTIC_DIR / f"{source}.yaml"
    if not file_path.exists():
        raise HTTPException(404, f"Source file not found: {source}")
    body["source"] = source
    file_path.write_text(yaml.dump(body, default_flow_style=False, sort_keys=False))
    _load_all()
    return {"status": "updated", "source": source}


class InterpretRequest(BaseModel):
    text: str


@router.post("/interpret")
async def interpret(req: InterpretRequest):
    """NL → KPI interpretation. Returns session_id; streams progress via SSE."""
    session_id = str(uuid.uuid4())

    # Build context from semantic layer
    if not _cache:
        _load_all()

    tables_context = []
    for source_key, data in _cache.items():
        if not data.get("tables"):
            continue
        for table in data["tables"]:
            cols = table.get("columns", {})
            col_info = [
                f"  - {name}: {meta.get('type', '?')} ({meta.get('business_term', name)}) [{','.join(meta.get('tags', []))}]"
                for name, meta in cols.items()
            ]
            tables_context.append(
                f"{source_key}.{table['name']} ({table.get('kind', '?')}):\n"
                f"  Description: {table.get('description', '')}\n"
                f"  PK: {table.get('primary_key', '?')}\n"
                f"  Columns:\n" + "\n".join(col_info)
            )

    context = "\n\n".join(tables_context)

    # If no API key, use keyword fallback
    if not ANTHROPIC_API_KEY:
        _keyword_fallback(session_id, req.text)
        return {"session_id": session_id, "mode": "keyword_fallback"}

    # Fire-and-forget Claude interpretation
    import asyncio
    asyncio.create_task(_run_interpretation(session_id, req.text, context))
    return {"session_id": session_id, "mode": "claude"}


def _keyword_fallback(session_id: str, text: str):
    """Simple keyword matching when no API key available."""
    if not _cache:
        _load_all()

    words = text.lower().split()
    matched_tables = []
    term_mappings = []

    for source_key, data in _cache.items():
        if not data.get("tables"):
            continue
        for table in data["tables"]:
            table_words = table.get("description", "").lower().split()
            if any(w in table_words for w in words):
                matched_tables.append({"source": source_key, "table": table["name"]})
            for col_name, col_meta in table.get("columns", {}).items():
                bterm = col_meta.get("business_term", "").lower()
                if any(w in bterm.lower() for w in words):
                    term_mappings.append({"term": bterm, "column": f"{source_key}.{table['name']}.{col_name}"})

    result = {
        "matched_tables": matched_tables[:5],
        "term_mappings": term_mappings[:10],
        "join_paths": [],
        "confidence": "LOW",
        "fallback": True,
    }
    publish("interpreter_progress", {"session_id": session_id, "done": True, "result": result})


async def _run_interpretation(session_id: str, text: str, context: str):
    """Run Claude interpretation asynchronously."""
    import anthropic

    client = anthropic.Anthropic(api_key=ANTHROPIC_API_KEY)
    prompt = f"""You are a semantic layer interpreter for a banking data platform.

Given this natural language KPI description, identify:
1. Which tables are needed (matched_tables)
2. Which columns map to terms in the description (term_mappings)
3. The join path between tables (join_paths)
4. Your confidence level (HIGH/MEDIUM/LOW)

Available tables:
{context}

User's KPI description: "{text}"

Respond with JSON only:
{{
  "reasoning_steps": ["step1", "step2", ...],
  "matched_tables": [{{"source": "...", "table": "...", "metric_columns": [...], "join_columns": [...]}}],
  "term_mappings": [{{"user_term": "...", "resolved": "source.table.column"}}],
  "join_paths": [{{"from": "source.table.col", "to": "source.table.col"}}],
  "confidence": "HIGH|MEDIUM|LOW"
}}"""

    try:
        # Stream reasoning steps
        publish("interpreter_progress", {"session_id": session_id, "step": "Analyzing natural language description..."})

        response = client.messages.create(
            model=CLAUDE_MODEL,
            max_tokens=2000,
            messages=[{"role": "user", "content": prompt}],
        )

        import json
        text_content = response.content[0].text
        # Try to parse JSON from response
        try:
            result = json.loads(text_content)
        except json.JSONDecodeError:
            # Try to extract JSON block
            start = text_content.find("{")
            end = text_content.rfind("}") + 1
            if start >= 0 and end > start:
                result = json.loads(text_content[start:end])
            else:
                result = {"error": "Could not parse response", "raw": text_content}

        # Publish reasoning steps
        for step in result.get("reasoning_steps", []):
            publish("interpreter_progress", {"session_id": session_id, "step": step})

        publish("interpreter_progress", {"session_id": session_id, "done": True, "result": result})

    except Exception as e:
        logger.error("interpretation_failed", error=str(e))
        publish("interpreter_progress", {"session_id": session_id, "done": True, "error": str(e)})
