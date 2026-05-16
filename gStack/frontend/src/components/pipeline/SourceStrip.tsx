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
    feedsTable: "settlement_positions",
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
    feedsTable: "mock_api_snapshot",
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
    feedsTable: "kyc_excel_data",
    icon: FileSpreadsheet,
    color: "green",
  },
];

interface Props {
  totalIssues: number;
  activeStage?: string | null;
}

export function SourceStrip({ totalIssues, activeStage }: Props) {
  const isRawActive = activeStage === "raw";

  return (
    <div className={`mx-4 mt-3 rounded-lg border bg-[#0d0d16] p-4 transition-all duration-500 ${
      isRawActive ? "border-amber-700/60 shadow-lg shadow-amber-900/20" : "border-[#1e1e2a]"
    }`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] uppercase tracking-[0.15em] text-[#555] font-bold">Source Systems</span>
        {totalIssues > 0 && (
          <span className="flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-900/30 text-amber-400 animate-pulse-dot">
            <AlertTriangle size={10} /> {totalIssues} active data issues
          </span>
        )}
      </div>
      <div className="grid grid-cols-3 gap-3">
        {SOURCES.map((src) => {
          const Icon = src.icon;
          const isAffected = isRawActive;
          const dotColor = isAffected ? "bg-amber-500 animate-pulse" :
                           src.status === "live" ? "bg-emerald-500" :
                           src.status === "scheduled" ? "bg-amber-500" : "bg-red-500";
          return (
            <div key={src.label} className={`rounded-lg border bg-[#08080d] p-3 transition-all duration-300 ${
              isAffected ? "border-amber-800/50 shadow-md shadow-amber-900/10" : "border-[#1e1e2a]"
            }`}>
              <div className="flex items-start gap-2">
                <div className={`w-8 h-8 rounded flex items-center justify-center ${
                  src.color === "blue" ? "bg-blue-900/30" :
                  src.color === "amber" ? "bg-amber-900/30" : "bg-green-900/30"
                }`}>
                  <Icon size={16} className={`${
                    src.color === "blue" ? "text-blue-400" :
                    src.color === "amber" ? "text-amber-400" : "text-green-400"
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] uppercase tracking-wider text-[#555]">{src.category}</div>
                  <div className="text-sm font-medium text-white truncate">{src.label}</div>
                </div>
              </div>
              <p className="mt-2 text-[11px] text-[#888] line-clamp-2">{src.description}</p>
              <div className="mt-2 flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
                <span className="text-[10px] text-[#555]">{isAffected ? "Incident detected" : src.freshness}</span>
              </div>
              <div className="mt-1 text-[10px] text-[#555]">→ feeds <span className="text-[#888]">{src.feeds}</span></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
