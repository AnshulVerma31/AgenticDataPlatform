"use client";

import { Bot, ArrowDown, Shield, GitBranch } from "lucide-react";

export function Legend() {
  return (
    <div className="flex items-center gap-4 px-4 py-2 border-t border-[#1e1e2a] text-[10px] text-[#555] flex-wrap">
      <span className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-dot" /> Healthy
      </span>
      <span className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-amber-500" /> Warning
      </span>
      <span className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-red-500" /> Incident
      </span>
      <span className="w-px h-3 bg-[#1e1e2a]" />
      <span className="flex items-center gap-1.5">
        <span className="w-3 h-1 rounded bg-amber-500" /> Raw
      </span>
      <span className="flex items-center gap-1.5">
        <span className="w-3 h-1 rounded bg-slate-400" /> Silver
      </span>
      <span className="flex items-center gap-1.5">
        <span className="w-3 h-1 rounded bg-yellow-500" /> Gold
      </span>
      <span className="flex items-center gap-1.5">
        <span className="w-3 h-1 rounded bg-blue-500" /> Consumption
      </span>
      <span className="w-px h-3 bg-[#1e1e2a]" />
      <span className="flex items-center gap-1.5">
        <ArrowDown size={10} className="text-blue-400 animate-flow" /> Data flow
      </span>
      <span className="flex items-center gap-1.5">
        <Bot size={10} className="text-emerald-400" /> Agent action
      </span>
      <span className="flex items-center gap-1.5">
        <GitBranch size={10} className="text-purple-400" /> Branch isolation
      </span>
      <span className="flex items-center gap-1.5">
        <Shield size={10} className="text-indigo-400" /> Governance
      </span>
      <span className="ml-auto text-[#555]">Auto-pilot runs full observe→plan→act→validate cycle</span>
    </div>
  );
}
