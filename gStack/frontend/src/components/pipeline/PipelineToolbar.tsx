"use client";

import { Camera, RefreshCw, Zap, AlertTriangle, X, Plus, Play, Pause, Bot } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Props {
  totalChanges: number;
  hasSnapshot: boolean;
  onSnapshot: () => void;
  onRebuild: () => void;
  onDisrupt: () => void;
  onSimulate: () => void;
  onClearDiffs: () => void;
  autoPilot?: boolean;
  onToggleAutoPilot?: () => void;
  lastAction?: string | null;
  lastActionTime?: number;
  governanceGauge?: React.ReactNode;
}

export function PipelineToolbar({
  totalChanges, hasSnapshot, onSnapshot, onRebuild, onDisrupt, onSimulate, onClearDiffs,
  autoPilot, onToggleAutoPilot, lastAction, lastActionTime, governanceGauge,
}: Props) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!lastActionTime) return;
    const interval = setInterval(() => {
      setElapsed(Math.round((Date.now() - lastActionTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [lastActionTime]);

  return (
    <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[#1e1e2a]">
      {/* Governance gauge */}
      {governanceGauge}

      <div className="w-px h-6 bg-[#1e1e2a] mx-1" />

      <span className="text-[10px] text-[#555] uppercase tracking-wider hidden xl:inline">Data Pipeline</span>

      {totalChanges > 0 && (
        <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-amber-900/40 text-amber-400 animate-slam">
          {totalChanges} changes
        </span>
      )}

      {/* Last action ticker */}
      {lastAction && (
        <span className="flex items-center gap-1 text-[10px] text-[#555]">
          <Bot size={10} className="text-emerald-400" />
          <span className="text-[#888]">{lastAction}</span>
          <span className="text-[#555]">· {elapsed}s ago</span>
        </span>
      )}

      <div className="flex-1" />

      {/* Auto-pilot toggle */}
      <button
        onClick={onToggleAutoPilot}
        className={`flex items-center gap-1 px-3 py-1.5 text-[11px] font-medium rounded border transition-colors ${
          autoPilot
            ? "bg-emerald-900/30 text-emerald-400 border-emerald-700/50 animate-pulse-dot"
            : "text-[#888] hover:text-white border-[#1e1e2a] hover:bg-[#1e1e2a]"
        }`}
      >
        {autoPilot ? <Pause size={12} /> : <Play size={12} />}
        {autoPilot ? "Auto-pilot ON" : "Auto-pilot"}
      </button>

      <button onClick={onSimulate} className="px-3 py-1.5 text-[11px] font-medium rounded bg-amber-600/20 text-amber-400 hover:bg-amber-600/30 border border-amber-600/30 transition-colors">
        <span className="flex items-center gap-1"><Zap size={12} /> Simulate Incident</span>
      </button>
      <button onClick={onSnapshot} className="px-3 py-1.5 text-[11px] font-medium rounded text-[#888] hover:text-white hover:bg-[#1e1e2a] border border-[#1e1e2a] transition-colors">
        <span className="flex items-center gap-1"><Camera size={12} /> Snapshot</span>
      </button>
      <button onClick={onRebuild} className="px-3 py-1.5 text-[11px] font-medium rounded text-[#888] hover:text-white hover:bg-[#1e1e2a] border border-[#1e1e2a] transition-colors">
        <span className="flex items-center gap-1"><RefreshCw size={12} /> Rebuild</span>
      </button>
      {totalChanges > 0 && (
        <button onClick={onClearDiffs} className="px-3 py-1.5 text-[11px] font-medium rounded text-[#555] hover:text-white border border-[#1e1e2a] transition-colors">
          <span className="flex items-center gap-1"><X size={12} /> Clear</span>
        </button>
      )}
      <div className="w-px h-6 bg-[#1e1e2a]" />
      <button onClick={onDisrupt} className="px-3 py-1.5 text-[11px] font-medium rounded text-red-400 hover:bg-red-900/20 border border-red-900/30 transition-colors">
        <span className="flex items-center gap-1"><AlertTriangle size={12} /> Break</span>
      </button>
      <Link href="/studio/kpi" className="px-3 py-1.5 text-[11px] font-medium rounded bg-blue-600 text-white hover:bg-blue-500 transition-colors">
        <span className="flex items-center gap-1"><Plus size={12} /> Report</span>
      </Link>
    </div>
  );
}
