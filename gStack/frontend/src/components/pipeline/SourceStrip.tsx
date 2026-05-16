"use client";

import { Building2, Globe, FileSpreadsheet, AlertTriangle } from "lucide-react";

const SOURCES = [
  {
    label: "Core Banking",
    category: "Operational DB",
    description: "Postgres-backed transaction & settlement system",
    status: "live",
    freshness: "Live · CDC stream",
    feeds: "Settlement Positions",
    icon: Building2,
    color: "blue",
  },
  {
    label: "Market Data Feed",
    category: "External API",
    description: "FX rates / credit scores / volatility · refreshed every 60s",
    status: "live",
    freshness: "Live · poll 60s",
    feeds: "Market Data",
    icon: Globe,
    color: "amber",
  },
  {
    label: "KYC Spreadsheet",
    category: "File drop",
    description: "KYC records imported from Ops-managed Excel sheet",
    status: "scheduled",
    freshness: "Daily upload · 06:00",
    feeds: "KYC Records",
    icon: FileSpreadsheet,
    color: "green",
  },
];

export function SourceStrip({ totalIssues }: { totalIssues: number }) {
  return (
    <div className="mx-4 mt-3 rounded-lg border border-[#1e1e2a] bg-[#0d0d16] p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] uppercase tracking-[0.15em] text-[#555] font-bold">Source Systems</span>
        {totalIssues > 0 && (
          <span className="flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-900/30 text-amber-400">
            <AlertTriangle size={10} /> {totalIssues} active data issues
          </span>
        )}
      </div>
      <div className="grid grid-cols-3 gap-3">
        {SOURCES.map((src) => {
          const Icon = src.icon;
          const dotColor = src.status === "live" ? "bg-emerald-500" : src.status === "scheduled" ? "bg-amber-500" : "bg-red-500";
          return (
            <div key={src.label} className="rounded-lg border border-[#1e1e2a] bg-[#08080d] p-3">
              <div className="flex items-start gap-2">
                <div className={`w-8 h-8 rounded flex items-center justify-center bg-${src.color}-900/30`}>
                  <Icon size={16} className={`text-${src.color}-400`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] uppercase tracking-wider text-[#555]">{src.category}</div>
                  <div className="text-sm font-medium text-white truncate">{src.label}</div>
                </div>
              </div>
              <p className="mt-2 text-[11px] text-[#888] line-clamp-2">{src.description}</p>
              <div className="mt-2 flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${dotColor} animate-pulse-dot`} />
                <span className="text-[10px] text-[#555]">{src.freshness}</span>
              </div>
              <div className="mt-1 text-[10px] text-[#555]">→ feeds <span className="text-[#888]">{src.feeds}</span></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
