"use client";

import { Camera, RefreshCw, Zap, AlertTriangle, X, Plus } from "lucide-react";
import Link from "next/link";

interface Props {
  totalChanges: number;
  hasSnapshot: boolean;
  onSnapshot: () => void;
  onRebuild: () => void;
  onDisrupt: () => void;
  onSimulate: () => void;
  onClearDiffs: () => void;
}

export function PipelineToolbar({ totalChanges, hasSnapshot, onSnapshot, onRebuild, onDisrupt, onSimulate, onClearDiffs }: Props) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-[#1e1e2a]">
      <span className="text-[11px] text-[#555] uppercase tracking-wider">Data Pipeline — Raw → Silver → Gold → Consumption</span>
      {totalChanges > 0 && (
        <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-amber-900/40 text-amber-400 animate-slam">
          {totalChanges} changes
        </span>
      )}
      <div className="flex-1" />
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
          <span className="flex items-center gap-1"><X size={12} /> Clear diffs</span>
        </button>
      )}
      <div className="w-px h-6 bg-[#1e1e2a]" />
      <button onClick={onDisrupt} className="px-3 py-1.5 text-[11px] font-medium rounded text-red-400 hover:bg-red-900/20 border border-red-900/30 transition-colors">
        <span className="flex items-center gap-1"><AlertTriangle size={12} /> Break Something</span>
      </button>
      <Link href="/studio/kpi" className="px-3 py-1.5 text-[11px] font-medium rounded bg-blue-600 text-white hover:bg-blue-500 transition-colors">
        <span className="flex items-center gap-1"><Plus size={12} /> New Report</span>
      </Link>
    </div>
  );
}
