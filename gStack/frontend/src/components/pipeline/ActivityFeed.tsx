"use client";

import { useState } from "react";
import { Bot, ChevronUp, ChevronDown, Shield, GitBranch, AlertTriangle, CheckCircle, Cpu } from "lucide-react";
import { useEventStore, SSEEvent } from "@/stores/event-store";

const AGENT_ICONS: Record<string, { icon: any; color: string }> = {
  quality_agent: { icon: Shield, color: "text-amber-400" },
  pipeline_agent: { icon: Cpu, color: "text-indigo-400" },
  governance_agent: { icon: Shield, color: "text-indigo-400" },
  supervisor_agent: { icon: Bot, color: "text-emerald-400" },
};

const EVENT_LABELS: Record<string, { icon: any; color: string; prefix: string }> = {
  "incident:detected": { icon: AlertTriangle, color: "text-red-400", prefix: "INCIDENT" },
  "agent:observing": { icon: Bot, color: "text-amber-400", prefix: "OBSERVING" },
  "agent:planning": { icon: Bot, color: "text-blue-400", prefix: "PLANNING" },
  "agent:acting": { icon: Cpu, color: "text-indigo-400", prefix: "ACTING" },
  "agent:completed": { icon: CheckCircle, color: "text-emerald-400", prefix: "COMPLETE" },
  "branch:created": { icon: GitBranch, color: "text-purple-400", prefix: "BRANCH" },
  "branch:merged": { icon: GitBranch, color: "text-emerald-400", prefix: "MERGED" },
  "pipeline:run_completed": { icon: Cpu, color: "text-blue-400", prefix: "PIPELINE" },
  "system:reset": { icon: Bot, color: "text-zinc-400", prefix: "SYSTEM" },
};

export function ActivityFeed() {
  const [expanded, setExpanded] = useState(true);
  const events = useEventStore((s) => s.events);

  // Filter to interesting events only
  const agentEvents = events
    .filter((e) => EVENT_LABELS[e.type])
    .slice(-20)
    .reverse();

  return (
    <div className={`border-t border-[#1e1e2a] bg-[#08080d] transition-all ${expanded ? "h-36" : "h-8"}`}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-2 px-4 py-1.5 text-[10px] uppercase tracking-[0.15em] text-[#555] hover:text-white"
      >
        <Bot size={10} className="text-emerald-400" />
        <span className="font-bold">Agent Activity</span>
        <span className="px-1.5 py-0.5 rounded bg-[#1e1e2a] text-[9px]">{agentEvents.length}</span>
        <span className="ml-auto">{expanded ? <ChevronDown size={10} /> : <ChevronUp size={10} />}</span>
      </button>
      {expanded && (
        <div className="px-4 pb-2 overflow-y-auto h-[calc(100%-28px)] space-y-0.5">
          {agentEvents.length === 0 && (
            <div className="text-[10px] text-[#555] italic py-2">No agent activity yet. Click &ldquo;Simulate Incident&rdquo; to trigger autonomous response.</div>
          )}
          {agentEvents.map((event, i) => {
            const cfg = EVENT_LABELS[event.type];
            if (!cfg) return null;
            const Icon = cfg.icon;
            const elapsed = Math.round((Date.now() - event.ts) / 1000);
            const data = event.data as any;
            return (
              <div key={`${event.ts}-${i}`} className="flex items-center gap-2 py-1 animate-slam">
                <Icon size={10} className={cfg.color} />
                <span className={`text-[9px] font-bold uppercase tracking-wider ${cfg.color} w-16`}>{cfg.prefix}</span>
                <span className="text-[10px] text-[#888] flex-1 truncate">
                  {data.table && <span className="font-mono text-white">{data.table}</span>}
                  {data.action && <span> · {data.action}</span>}
                  {data.kind && <span> · {data.kind}</span>}
                  {data.status && <span> · {data.status}</span>}
                  {data.pks && <span> · {data.pks.length} rows affected</span>}
                </span>
                <span className="text-[9px] text-[#555]">{elapsed}s ago</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
