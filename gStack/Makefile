.PHONY: setup dev reset demo-reset test

setup:
	cd backend && python3.12 -m venv .venv && \
		.venv/bin/pip install --upgrade pip && \
		.venv/bin/pip install \
			"fastapi>=0.115" \
			"uvicorn[standard]>=0.32" \
			"duckdb>=1.1" \
			"anthropic>=0.40" \
			"structlog>=24.4" \
			"sse-starlette>=2.1" \
			"pydantic>=2.9" \
			"PyYAML>=6.0" \
			"faker>=30.0"
	cd frontend && npm install

dev:
	@echo "Starting backend on :8000 and frontend on :3000"
	@cd backend && .venv/bin/uvicorn app.main:app --reload --port 8000 &
	@cd frontend && npm run dev &
	@wait

reset:
	rm -f backend/data/gstack.duckdb
	@echo "Database reset. Restart backend to re-seed."

demo-reset:
	curl -s -X POST http://localhost:8000/api/demo/reset | python3 -m json.tool

test:
	cd backend && .venv/bin/python -m pytest tests/ -v
