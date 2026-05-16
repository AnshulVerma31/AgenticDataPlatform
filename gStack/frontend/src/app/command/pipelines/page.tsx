"use client";

import { useEffect, useState } from "react";
import { GitBranch, CheckCircle, AlertTriangle, Clock, Bot, Shield, Cpu, Eye, RefreshCw } from "lucide-react";
import { api } from "@/lib/api";

const STATUS_CONFIG: Record<string, { icon: any; color: string }> = {
  healthy: { icon: CheckCircle, color: "text-emerald-400" },
  warning: { icon: AlertTriangle, color: "text-amber-400" },
  failed: { icon: AlertTriangle, color: "text-red-400" },
};

const AGENT_ICONS: Record<string, { icon: any; color: string }> = {
  quality_agent: { icon: Eye, color: "text-amber-400 bg-amber-900/30 border-amber-800/50" },
  pipeline_agent: { icon: Cpu, color: "text-indigo-400 bg-indigo-900/30 border-indigo-800/50" },
  governance_agent: { icon: Shield, color: "text-indigo-400 bg-indigo-900/30 border-indigo-800/50" },
  supervisor_agent: { icon: Bot, color: "text-emerald-400 bg-emerald-900/30 border-emerald-800/50" },
};

export default function PipelinesPage() {
  const [pipelines, setPipelines] = useState<any[]>([]);
  const [audit, setAudit] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    const [p, a] = await Promise.all([api.pipelines(), api.audit()]);
    setPipelines(p.pipelines);
    setAudit(a.actions);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-lg font-bold text-white">Pipelines & Audit Trail</h1>
          <p className="text-xs text-[#555]">Data transformation pipelines and immutable agent action log</p>
        </div>
        <button onClick={load} className="flex items-center gap-1 px-3 py-1.5 text-[11px] rounded border border-[#1e1e2a] text-[#888] hover:text-white">
          <RefreshCw size={12} className={loading ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      {/* Pipeline list */}
      <div className="space-y-2 mb-8">
        {pipelines.map((pl) => {
          const cfg = STATUS_CONFIG[pl.status] || STATUS_CONFIG.healthy;
          const Icon = cfg.icon;
          return (
            <div key={pl.id} className="flex items-center gap-4 p-3 rounded-lg border border-[#1e1e2a] bg-[#0d0d16] hover:border-[#2a2a3a] transition-colors">
              <GitBranch size={14} className="text-[#555]" />
              <div className="flex-1">
                <div className="text-xs font-medium text-white">{pl.name}</div>
                <div className="text-[10px] text-[#555]">{pl.stage}</div>
              </div>
              <div className="flex items-center gap-1">
                <Icon size={12} className={cfg.color} />
                <span className={`text-[10px] ${cfg.color}`}>{pl.status}</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-[#555]">
                <Clock size={10} /> {pl.schedule}
              </div>
            </div>
          );
        })}
      </div>

      {/* Audit Trail Timeline */}
      <div>
        <h2 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
          <Shield size={14} className="text-indigo-400" /> Immutable Audit Trail
          <span className="px-1.5 py-0.5 rounded text-[9px] bg-[#1e1e2a] text-[#555]">{audit.length} actions</span>
        </h2>
        <div className="relative pl-6">
          {/* Timeline line */}
          <div className="absolute left-[11px] top-0 bottom-0 w-px bg-[#1e1e2a]" />

          {audit.length === 0 && (
            <div className="text-[11px] text-[#555] italic py-4">No audit entries yet. Run &ldquo;Simulate Incident&rdquo; on the Overview page to generate agent actions.</div>
          )}

          {audit.map((action, i) => {
            const agentCfg = AGENT_ICONS[action.agent_name] || AGENT_ICONS.quality_agent;
            const AgentIcon = agentCfg.icon;
            return (
              <div key={action.action_id || i} className="relative flex items-start gap-3 pb-3 animate-slide-up">
                {/* Timeline dot */}
                <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${agentCfg.color} z-10`}>
                  <AgentIcon size={10} />
                </div>
                <div className="flex-1 rounded-lg border border-[#1e1e2a] bg-[#08080d] p-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-white uppercase">{action.action_type}</span>
                    <span className="text-[10px] text-[#555]">·</span>
                    <span className="text-[10px] text-[#888] font-mono">{action.target_table}</span>
                    <span className="ml-auto text-[9px] text-[#555]">{action.created_at}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-[#555]">{action.agent_name?.replace("_", " ")}</span>
                    {action.branch_name && (
                      <span className="flex items-center gap-0.5 text-[9px] text-purple-400">
                        <GitBranch size={8} /> {action.branch_name}
                      </span>
                    )}
                  </div>
                  {action.details && <p className="text-[10px] text-[#555] mt-1">{action.details}</p>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
