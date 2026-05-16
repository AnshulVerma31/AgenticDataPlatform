"use client";

import { create } from "zustand";

export interface SSEEvent {
  type: string;
  data: Record<string, unknown>;
  ts: number;
}

interface EventState {
  events: SSEEvent[];
  connected: boolean;
  addEvent: (event: SSEEvent) => void;
  setConnected: (v: boolean) => void;
  clear: () => void;
}

export const useEventStore = create<EventState>((set) => ({
  events: [],
  connected: false,
  addEvent: (event) =>
    set((state) => ({
      events: [...state.events.slice(-499), event],
    })),
  setConnected: (connected) => set({ connected }),
  clear: () => set({ events: [] }),
}));
