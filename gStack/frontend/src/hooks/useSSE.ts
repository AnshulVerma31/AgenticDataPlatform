"use client";

import { useEffect, useRef } from "react";
import { useEventStore } from "@/stores/event-store";

export function useSSE() {
  const addEvent = useEventStore((s) => s.addEvent);
  const setConnected = useEventStore((s) => s.setConnected);
  const ref = useRef<EventSource | null>(null);

  useEffect(() => {
    const es = new EventSource("/api/events");
    ref.current = es;

    es.onopen = () => setConnected(true);
    es.onerror = () => setConnected(false);

    const handleEvent = (e: MessageEvent) => {
      try {
        const data = JSON.parse(e.data);
        addEvent({ type: e.type, data, ts: Date.now() });
      } catch {}
    };

    // Listen to all known event types
    const types = [
      "scenario:started", "scenario:step", "scenario:completed", "scenario:failed",
      "agent:observing", "agent:planning", "agent:acting", "agent:completed",
      "branch:created", "branch:validated", "branch:merged", "branch:rolled_back",
      "incident:detected", "incident:assigned", "incident:resolved",
      "governance:score_updated", "governance:contract_violated",
      "pipeline:run_started", "pipeline:run_completed", "pipeline:failed",
      "model:drift_detected", "model:retrained", "model:promoted",
      "system:reset", "system:template_changed",
      "metric_update", "interpreter_progress", "heartbeat",
    ];
    types.forEach((t) => es.addEventListener(t, handleEvent));

    return () => {
      es.close();
      setConnected(false);
    };
  }, [addEvent, setConnected]);
}
