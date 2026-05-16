"""SSE event bus — single pub/sub for all real-time events."""

import asyncio
import json
import time
from typing import Any
from collections import deque

import structlog

logger = structlog.get_logger()

_subscribers: list[asyncio.Queue] = []
_history: deque = deque(maxlen=500)


def publish(event_type: str, data: dict[str, Any] | None = None):
    """Publish an event to all subscribers."""
    payload = {
        "type": event_type,
        "data": data or {},
        "ts": time.time(),
    }
    _history.append(payload)
    for q in _subscribers:
        try:
            q.put_nowait(payload)
        except asyncio.QueueFull:
            pass


def subscribe() -> asyncio.Queue:
    """Create a new subscriber queue."""
    q: asyncio.Queue = asyncio.Queue(maxsize=100)
    _subscribers.append(q)
    return q


def unsubscribe(q: asyncio.Queue):
    """Remove a subscriber."""
    if q in _subscribers:
        _subscribers.remove(q)


def get_history() -> list[dict]:
    """Get recent event history."""
    return list(_history)
