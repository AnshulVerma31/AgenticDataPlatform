"use client";

import { useState, useEffect, useCallback } from "react";
import { X, ChevronRight, Shield, Cpu, Eye, Brain, CheckCircle, GitBranch, Sparkles } from "lucide-react";
import { useEventStore } from "@/stores/event-store";

const BEATS = [
  { tag: "DETECT", headline: "Anomaly Detected", agent: "Quality", agentColor: "amber", icon: Eye, description: "Data quality monitors flagged unexpected changes in raw data", thought: "Monitoring data quality metrics... deviation detected in settlement_positions. Status distribution shifted unexpectedly.", phase: "observe" },
  { tag: "OBSERVE", headline: "Gathering Evidence", agent: "Quality", agentColor: "amber", icon: Eye, description: "Agent inspects affected rows against last known good state", thought: "Inspecting affected rows. Comparing current state against last snapshot. 3 positions flipped from SETTLED → FAILED without corresponding trade events.", phase: "observe" },
  { tag: "DIAGNOSE", headline: "Root Cause Identified", agent: "Quality", agentColor: "amber", icon: Brain, description: "Diagnosis complete — source data corruption confirmed", thought: "Root cause: upstream data corruption. No matching events in audit trail. This is an external mutation, not a legitimate state change.", phase: "plan" },
  { tag: "BRANCH", headline: "Isolation Branch Created", agent: "Pipeline", agentColor: "indigo", icon: GitBranch, description: "Work isolated to branch to prevent downstream contamination", thought: "Creating branch_a7f2 to isolate repair work. Main branch remains untouched until validation passes.", phase: "act" },
  { tag: "REBUILD", headline: "Rebuilding Pipeline", agent: "Pipeline", agentColor: "indigo", icon: Cpu, description: "Re-materialising silver and gold layers from corrected raw data", thought: "Re-materialising silver.validated_positions and gold.settlement_health_daily from corrected raw data. Applying T+2 compliance rules.", phase: "act" },
  { tag: "VALIDATE", headline: "Validation Passed", agent: "Governance", agentColor: "indigo", icon: Shield, description: "All governance contracts re-checked against rebuilt data", thought: "Running 6 governance contracts against rebuilt data. All pass: kyc_freshness ✓, settlement_t2_window ✓, pii_redaction ✓, settlement_amount_threshold ✓.", phase: "validate" },
  { tag: "MERGE", headline: "Branch Merged to Main", agent: "Supervisor", agentColor: "emerald", icon: CheckCircle, description: "Supervisor approved — changes promoted to production", thought: "All validations green. Approving merge of branch_a7f2 → main. Audit record written. Downstream consumers notified.", phase: "validate" },
  { tag: "STABLE", headline: "System Stable", agent: "Supervisor", agentColor: "emerald", icon: Sparkles, description: "All monitors green — incident resolved autonomously", thought: "All monitors returning to baseline. Incident fully resolved by autonomous agent collaboration. No human intervention required.", phase: "report" },
];

const PHASE_LABELS: Record<string, { label: string; color: string }> = {
  observe: { label: "OBSERVE", color: "text-amber-400" },
  plan: { label: "PLAN", color: "text-blue-400" },
  act: { label: "ACT", color: "text-indigo-400" },
  validate: { label: "VALIDATE", color: "text-emerald-400" },
  report: { label: "REPORT", color: "text-emerald-400" },
};

interface Props {
  disruption: any;
  onClose: () => void;
  onRebuild: () => void;
}

export function NarrativeOverlay({ disruption, onClose, onRebuild }: Props) {
  const [beat, setBeat] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [thoughtVisible, setThoughtVisible] = useState(false);
  const addEvent = useEventStore((s) => s.addEvent);

  const advance = useCallback(() => {
    if (beat < BEATS.length - 1) {
      setBeat((b) => b + 1);
      setThoughtVisible(false);
    } else {
      onClose();
    }
  }, [beat, onClose]);

  // Show thought bubble with typing delay
  useEffect(() => {
    setThoughtVisible(false);
    const timer = setTimeout(() => setThoughtVisible(true), 400);
    return () => clearTimeout(timer);
  }, [beat]);

  // Emit SSE events for the activity feed
  useEffect(() => {
    const current = BEATS[beat];
    const eventMap: Record<number, string> = {
      0: "incident:detected",
      1: "agent:observing",
      2: "agent:planning",
      3: "branch:created",
      4: "agent:acting",
      5: "agent:completed",
      6: "branch:merged",
      7: "agent:completed",
    };
    const eventType = eventMap[beat];
    if (eventType) {
      addEvent({
        type: eventType,
        data: {
          agent: current.agent.toLowerCase() + "_agent",
          table: disruption?.table || "settlement_positions",
          action: current.headline,
          kind: disruption?.kind,
          status: current.tag,
        },
        ts: Date.now(),
      });
    }
  }, [beat, addEvent, disruption]);

  useEffect(() => {
    if (beat === 4) onRebuild();
    if (beat === 7) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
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
  const haloColor = current.agentColor === "amber" ? "ring-amber-500/40 shadow-amber-500/20" :
                    current.agentColor === "indigo" ? "ring-indigo-500/40 shadow-indigo-500/20" : "ring-emerald-500/40 shadow-emerald-500/20";
  const btnColor = current.agentColor === "amber" ? "bg-amber-600 hover:bg-amber-500" :
                   current.agentColor === "indigo" ? "bg-indigo-600 hover:bg-indigo-500" : "bg-emerald-600 hover:bg-emerald-500";
  const agentBg = current.agentColor === "amber" ? "bg-amber-900/40 text-amber-400 border-amber-800/50" :
                  current.agentColor === "indigo" ? "bg-indigo-900/40 text-indigo-400 border-indigo-800/50" :
                  "bg-emerald-900/40 text-emerald-400 border-emerald-800/50";
  const phaseInfo = PHASE_LABELS[current.phase];
  const Icon = current.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      {/* Confetti */}
      {showConfetti && <Confetti />}

      <div className={`relative w-full max-w-2xl rounded-2xl border border-[#1e1e2a] bg-[#0d0d16] p-6 ring-4 shadow-2xl ${haloColor} transition-all duration-500`}>
        <button onClick={onClose} className="absolute top-4 right-4 text-[#555] hover:text-white">
          <X size={16} />
        </button>

        {/* Step counter + phase */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-[10px] text-[#555] uppercase tracking-wider">{beat + 1}/{BEATS.length}</span>
          <div className="flex gap-1">
            {BEATS.map((_, i) => (
              <span key={i} className={`w-2 h-2 rounded-full transition-all duration-300 ${i <= beat ? (i === beat ? "bg-white scale-125" : "bg-[#555]") : "bg-[#2a2a3a]"}`} />
            ))}
          </div>
          <span className={`ml-auto px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${phaseInfo.color} bg-[#1e1e2a]`}>
            {phaseInfo.label}
          </span>
        </div>

        {/* Agent identity with avatar */}
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${agentBg} ${beat === 4 || beat === 5 ? "animate-pulse" : ""}`}>
            <Icon size={18} />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.15em] text-[#888]">{current.tag}</div>
            <h2 className="text-xl font-bold text-white">{current.headline}</h2>
          </div>
        </div>

        <p className="text-sm text-[#888] mb-4">{current.description}</p>

        {/* Agent thought bubble — OPAV visible */}
        <div className={`rounded-lg border border-[#1e1e2a] bg-[#0a0a0f] p-3 mb-4 transition-all duration-500 ${thoughtVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}`}>
          <div className="flex items-center gap-1.5 mb-1.5">
            <Brain size={10} className={phaseInfo.color} />
            <span className={`text-[9px] uppercase tracking-wider font-bold ${phaseInfo.color}`}>Agent Reasoning</span>
          </div>
          <p className="text-[11px] text-[#888] leading-relaxed italic">&ldquo;{current.thought}&rdquo;</p>
        </div>

        {/* Branch visualization for beats 3-6 */}
        {beat >= 3 && beat <= 6 && (
          <div className="rounded-lg border border-[#1e1e2a] bg-[#08080d] p-3 mb-4">
            <div className="flex items-center gap-2 text-[10px]">
              <GitBranch size={12} className="text-purple-400" />
              <span className="text-[#555]">main</span>
              <span className="text-purple-400">──┐</span>
              <span className={`font-mono ${beat >= 6 ? "text-emerald-400" : "text-purple-400"}`}>branch_a7f2</span>
              {beat >= 6 && <span className="text-emerald-400">──┘ merged</span>}
              {beat < 6 && <span className="text-[#555]">(isolated)</span>}
            </div>
            <div className="mt-1 flex gap-1">
              {["raw", "silver", "gold"].map((stage) => (
                <span key={stage} className={`px-1.5 py-0.5 rounded text-[8px] ${
                  beat >= 5 ? "bg-emerald-900/30 text-emerald-400" :
                  beat >= 4 ? "bg-indigo-900/30 text-indigo-400" :
                  "bg-purple-900/30 text-purple-400"
                }`}>{stage}</span>
              ))}
            </div>
          </div>
        )}

        {/* Before/After evidence — cell-highlighted table */}
        {beforeAfter.length > 0 && (
          <div className="rounded-lg border border-[#1e1e2a] bg-[#08080d] p-3 mb-4">
            <div className="text-[9px] uppercase tracking-wider text-[#555] mb-2">
              Evidence — {disruption?.table} · {disruption?.kind}
            </div>
            <table className="w-full text-[11px]">
              <thead>
                <tr className="text-[9px] uppercase tracking-wider text-[#555]">
                  <th className="text-left py-1 pr-2">Row Key</th>
                  <th className="text-left py-1 pr-2">Field</th>
                  <th className="text-left py-1 pr-2">Before</th>
                  <th className="text-left py-1">After</th>
                </tr>
              </thead>
              <tbody>
                {beforeAfter.slice(0, 3).map((row: any, i: number) => {
                  const resolved = beat >= 5;
                  return (
                    <tr key={i} className="border-t border-[#1e1e2a]">
                      <td className="py-1.5 pr-2 font-mono text-[#888]">{row.pk}</td>
                      <td className="py-1.5 pr-2 text-[#555]">{row.column}</td>
                      <td className="py-1.5 pr-2">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${resolved ? "bg-emerald-900/30 text-emerald-400" : "bg-[#1e1e2a] text-[#888]"}`}>
                          {String(row.before)}
                        </span>
                      </td>
                      <td className="py-1.5">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono transition-all duration-500 ${
                          resolved ? "bg-emerald-900/30 text-emerald-400" : "bg-red-900/30 text-red-400 animate-pulse"
                        }`}>
                          {resolved ? String(row.before) : String(row.after)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Swimlane — multi-agent handoff visualization */}
        <div className="flex items-center gap-1 mb-4 overflow-x-auto">
          {BEATS.map((b, i) => {
            const isActive = i === beat;
            const isPast = i < beat;
            const agentC = b.agentColor === "amber" ? "border-amber-600 bg-amber-900/20" :
                           b.agentColor === "indigo" ? "border-indigo-600 bg-indigo-900/20" : "border-emerald-600 bg-emerald-900/20";
            const agentCPast = b.agentColor === "amber" ? "border-amber-800 bg-amber-900/10" :
                              b.agentColor === "indigo" ? "border-indigo-800 bg-indigo-900/10" : "border-emerald-800 bg-emerald-900/10";
            return (
              <div key={i} className="flex items-center">
                <div className={`px-1.5 py-0.5 rounded border text-[8px] transition-all ${
                  isActive ? `${agentC} text-white scale-110` : isPast ? `${agentCPast} text-[#555]` : "border-[#1e1e2a] text-[#333]"
                }`}>
                  {b.agent[0]}
                </div>
                {i < BEATS.length - 1 && <span className={`text-[8px] mx-0.5 ${isPast ? "text-[#555]" : "text-[#2a2a3a]"}`}>→</span>}
              </div>
            );
          })}
        </div>

        {/* Next button */}
        <div className="flex items-center gap-3">
          <button
            onClick={advance}
            className={`flex items-center gap-1 px-4 py-2 rounded text-sm font-medium text-white ${btnColor} transition-colors`}
          >
            {beat === BEATS.length - 1 ? "Done" : "Next"} <ChevronRight size={14} />
          </button>
          <span className="text-[10px] text-[#555]">Space or → to advance · Esc to exit</span>
        </div>
      </div>
    </div>
  );
}

function Confetti() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[60] overflow-hidden">
      {Array.from({ length: 50 }).map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 0.5;
        const duration = 2 + Math.random() * 2;
        const size = 4 + Math.random() * 6;
        const colors = ["#22c55e", "#3b82f6", "#f59e0b", "#a855f7", "#ec4899"];
        const color = colors[i % colors.length];
        const rotation = Math.random() * 360;
        return (
          <div
            key={i}
            className="absolute top-0"
            style={{
              left: `${left}%`,
              width: `${size}px`,
              height: `${size}px`,
              backgroundColor: color,
              borderRadius: Math.random() > 0.5 ? "50%" : "2px",
              animation: `confetti-fall ${duration}s ease-in ${delay}s forwards`,
              transform: `rotate(${rotation}deg)`,
            }}
          />
        );
      })}
    </div>
  );
}
