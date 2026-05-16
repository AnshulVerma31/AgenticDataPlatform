"""SSE event stream endpoint."""

import asyncio
import json

from fastapi import APIRouter
from sse_starlette.sse import EventSourceResponse

from app.core.events import subscribe, unsubscribe

router = APIRouter()


@router.get("/events")
async def event_stream():
    """Server-Sent Events stream for real-time updates."""

    async def generate():
        q = subscribe()
        try:
            while True:
                try:
                    event = await asyncio.wait_for(q.get(), timeout=15.0)
                    yield {
                        "event": event["type"],
                        "data": json.dumps(event["data"]),
                    }
                except asyncio.TimeoutError:
                    yield {"event": "heartbeat", "data": json.dumps({"ts": 0})}
        except asyncio.CancelledError:
            pass
        finally:
            unsubscribe(q)

    return EventSourceResponse(generate())
