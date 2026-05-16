"use client";

import { useEffect, useState } from "react";
import { Brain, CheckCircle, AlertTriangle, FlaskConical } from "lucide-react";
import { api } from "@/lib/api";

const STATUS_ICON: Record<string, { icon: any; color: string }> = {
  production: { icon: CheckCircle, color: "text-emerald-400" },
  staging: { icon: FlaskConical, color: "text-amber-400" },
  retired: { icon: AlertTriangle, color: "text-red-400" },
};

export default function ModelsPage() {
  const [models, setModels] = useState<any[]>([]);

  useEffect(() => {
    api.models().then((d) => setModels(d.models));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-lg font-bold text-white mb-1">Models</h1>
      <p className="text-xs text-[#555] mb-6">ML and analytical models deployed across the platform</p>
      <div className="grid grid-cols-2 gap-3">
        {models.map((m) => {
          const cfg = STATUS_ICON[m.status] || STATUS_ICON.production;
          const Icon = cfg.icon;
          const driftColor = m.drift_score > 0.05 ? "text-amber-400" : "text-emerald-400";
          return (
            <div key={m.id} className="p-4 rounded-lg border border-[#1e1e2a] bg-[#0d0d16]">
              <div className="flex items-center gap-2 mb-2">
                <Brain size={14} className="text-[#555]" />
                <span className="text-sm font-medium text-white">{m.name}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div>
                  <span className="text-[#555]">Version</span>
                  <div className="text-white">{m.version}</div>
                </div>
                <div>
                  <span className="text-[#555]">Status</span>
                  <div className="flex items-center gap-1"><Icon size={10} className={cfg.color} /><span className={cfg.color}>{m.status}</span></div>
                </div>
                <div>
                  <span className="text-[#555]">Accuracy</span>
                  <div className="text-white">{(m.accuracy * 100).toFixed(1)}%</div>
                </div>
                <div>
                  <span className="text-[#555]">Drift</span>
                  <div className={driftColor}>{m.drift_score.toFixed(3)}</div>
                </div>
              </div>
              <div className="mt-2 text-[9px] text-[#555]">Last retrained: {m.last_retrained}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
