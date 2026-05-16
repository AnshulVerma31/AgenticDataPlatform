"use client";

import { useState, useEffect, useCallback } from "react";
import { X, ChevronRight } from "lucide-react";
import { api } from "@/lib/api";

const BEATS = [
  { tag: "DETECT", headline: "Anomaly Detected", agent: "Quality", agentColor: "amber", description: "Data quality monitors flagged unexpected changes in raw data" },
  { tag: "OBSERVE", headline: "Gathering Evidence", agent: "Quality", agentColor: "amber", description: "Agent inspects affected rows and compares against last known good state" },
  { tag: "DIAGNOSE", headline: "Root Cause Identified", agent: "Quality", agentColor: "amber", description: "Diagnosis complete — source data corruption confirmed" },
  { tag: "BRANCH", headline: "Isolation Branch Created", agent: "Pipeline", agentColor: "indigo", description: "Work isolated to branch to prevent downstream contamination" },
  { tag: "REBUILD", headline: "Rebuilding Pipeline", agent: "Pipeline", agentColor: "indigo", description: "Re-materialising silver and gold layers from corrected raw data" },
  { tag: "VALIDATE", headline: "Validation Passed", agent: "Governance", agentColor: "indigo", description: "All governance contracts re-checked against rebuilt data" },
  { tag: "MERGE", headline: "Branch Merged to Main", agent: "Supervisor", agentColor: "emerald", description: "Supervisor approved — changes promoted to production" },
  { tag: "STABLE", headline: "System Stable", agent: "Supervisor", agentColor: "emerald", description: "All monitors green — incident resolved autonomously" },
];

interface Props {
  disruption: any;
  onClose: () => void;
  onRebuild: () => void;
}

export function NarrativeOverlay({ disruption, onClose, onRebuild }: Props) {
  const [beat, setBeat] = useState(0);

  const advance = useCallback(() => {
    if (beat < BEATS.length - 1) {
      setBeat((b) => b + 1);
    } else {
      onClose();
    }
  }, [beat, onClose]);

  useEffect(() => {
    if (beat === 4) {
      // Trigger rebuild at beat 5
      onRebuild();
    }
  }, [beat, onRebuild]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === " " || e.key === "ArrowRight") { e.preventDefault(); advance(); }
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [advance, onClose]);

  const current = BEATS[beat];
  const beforeAfter = disruption?.before_after || [];
  const haloColor = current.agentColor === "amber" ? "ring-amber-500/30" :
                    current.agentColor === "indigo" ? "ring-indigo-500/30" : "ring-emerald-500/30";
  const btnColor = current.agentColor === "amber" ? "bg-amber-600 hover:bg-amber-500" :
                   current.agentColor === "indigo" ? "bg-indigo-600 hover:bg-indigo-500" : "bg-emerald-600 hover:bg-emerald-500";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className={`relative w-full max-w-lg rounded-2xl border border-[#1e1e2a] bg-[#0d0d16] p-6 ring-4 ${haloColor} transition-all`}>
        <button onClick={onClose} className="absolute top-4 right-4 text-[#555] hover:text-white">
          <X size={16} />
        </button>

        {/* Step counter */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[10px] text-[#555] uppercase tracking-wider">{beat + 1}/{BEATS.length}</span>
          <div className="flex gap-1">
            {BEATS.map((_, i) => (
              <span key={i} className={`w-1.5 h-1.5 rounded-full ${i <= beat ? (i === beat ? "bg-white" : "bg-[#555]") : "bg-[#2a2a3a]"}`} />
            ))}
          </div>
        </div>

        {/* Eyebrow + headline */}
        <div className="text-[10px] uppercase tracking-[0.15em] text-[#888] mb-1">{current.tag}</div>
        <h2 className="text-xl font-bold text-white mb-1">{current.headline}</h2>
        <p className="text-sm text-[#888] mb-4">{current.description}</p>

        {/* Affected table */}
        {disruption && (
          <div className="text-[10px] uppercase tracking-wider text-[#555] mb-2">
            Affected: <span className="text-white font-mono">{disruption.table}</span> · {disruption.kind}
          </div>
        )}

        {/* Before/After evidence */}
        {beforeAfter.length > 0 && (
          <div className="rounded-lg border border-[#1e1e2a] bg-[#08080d] p-3 mb-4 space-y-2">
            {beforeAfter.slice(0, 3).map((row: any, i: number) => (
              <div key={i} className="flex items-center gap-2 text-[11px]">
                <span className="font-mono text-[#888]">{row.pk}</span>
                <span className="text-[#555]">·</span>
                <span className="text-[#555]">{row.column}</span>
                <span className="text-[#555]">·</span>
                <span className={beat >= 5 ? "text-emerald-400" : "text-red-400"}>
                  {String(row.before)} → {beat >= 5 ? String(row.before) : String(row.after)}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Agent chip */}
        <div className="flex items-center gap-2 mb-4">
          <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
            current.agentColor === "amber" ? "bg-amber-900/40 text-amber-400" :
            current.agentColor === "indigo" ? "bg-indigo-900/40 text-indigo-400" :
            "bg-emerald-900/40 text-emerald-400"
          }`}>
            {current.agent} Agent
          </span>
        </div>

        {/* Next button */}
        <button
          onClick={advance}
          className={`flex items-center gap-1 px-4 py-2 rounded text-sm font-medium text-white ${btnColor} transition-colors`}
        >
          {beat === BEATS.length - 1 ? "Done" : "Next"} <ChevronRight size={14} />
        </button>

        <div className="mt-3 text-[10px] text-[#555]">Press Space or → to advance · Esc to exit</div>
      </div>
    </div>
  );
}
