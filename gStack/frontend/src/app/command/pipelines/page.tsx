"use client";

import { useEffect, useState } from "react";
import { GitBranch, CheckCircle, AlertTriangle, Clock } from "lucide-react";
import { api } from "@/lib/api";

const STATUS_CONFIG: Record<string, { icon: any; color: string }> = {
  healthy: { icon: CheckCircle, color: "text-emerald-400" },
  warning: { icon: AlertTriangle, color: "text-amber-400" },
  failed: { icon: AlertTriangle, color: "text-red-400" },
};

export default function PipelinesPage() {
  const [pipelines, setPipelines] = useState<any[]>([]);

  useEffect(() => {
    api.pipelines().then((d) => setPipelines(d.pipelines));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-lg font-bold text-white mb-1">Pipelines</h1>
      <p className="text-xs text-[#555] mb-6">Data transformation pipelines across the medallion architecture</p>
      <div className="space-y-2">
        {pipelines.map((pl) => {
          const cfg = STATUS_CONFIG[pl.status] || STATUS_CONFIG.healthy;
          const Icon = cfg.icon;
          return (
            <div key={pl.id} className="flex items-center gap-4 p-4 rounded-lg border border-[#1e1e2a] bg-[#0d0d16] hover:border-[#2a2a3a] transition-colors">
              <GitBranch size={16} className="text-[#555]" />
              <div className="flex-1">
                <div className="text-sm font-medium text-white">{pl.name}</div>
                <div className="text-[10px] text-[#555]">{pl.stage}</div>
              </div>
              <div className="flex items-center gap-1">
                <Icon size={12} className={cfg.color} />
                <span className={`text-[10px] ${cfg.color}`}>{pl.status}</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-[#555]">
                <Clock size={10} /> {pl.schedule}
              </div>
              <div className="text-[10px] text-[#555]">{pl.last_run}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
