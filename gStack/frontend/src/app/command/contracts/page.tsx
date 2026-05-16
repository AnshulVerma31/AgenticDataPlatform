"use client";

import { useEffect, useState } from "react";
import { Shield, CheckCircle, AlertTriangle } from "lucide-react";
import { api } from "@/lib/api";

export default function ContractsPage() {
  const [contracts, setContracts] = useState<any[]>([]);

  useEffect(() => {
    api.contracts().then((d) => setContracts(d.contracts));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-lg font-bold text-white mb-1">Governance Contracts</h1>
      <p className="text-xs text-[#555] mb-6">Data quality and compliance contracts enforced by autonomous agents</p>
      <div className="space-y-2">
        {contracts.map((c) => {
          const isWarning = c.status === "warning" || c.violations > 0;
          return (
            <div key={c.id} className="flex items-center gap-4 p-4 rounded-lg border border-[#1e1e2a] bg-[#0d0d16]">
              <Shield size={16} className={isWarning ? "text-amber-400" : "text-emerald-400"} />
              <div className="flex-1">
                <div className="text-sm font-medium text-white">{c.name}</div>
                <div className="text-[10px] text-[#555] font-mono">{c.rule_id}</div>
              </div>
              <div className="flex items-center gap-1">
                {isWarning ? <AlertTriangle size={12} className="text-amber-400" /> : <CheckCircle size={12} className="text-emerald-400" />}
                <span className={`text-[10px] ${isWarning ? "text-amber-400" : "text-emerald-400"}`}>{c.status}</span>
              </div>
              <div className="text-right">
                <div className={`text-xs font-medium ${c.violations > 0 ? "text-red-400" : "text-emerald-400"}`}>
                  {c.violations} violations
                </div>
                <div className="text-[9px] text-[#555]">{c.owner}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
