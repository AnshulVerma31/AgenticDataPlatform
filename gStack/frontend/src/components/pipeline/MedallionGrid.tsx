"use client";

import {
  FileSpreadsheet, Building2, TrendingUp, Users, CheckCircle, Database,
  BarChart3, Shield, AlertTriangle, MonitorDot
} from "lucide-react";

const ICONS: Record<string, any> = {
  FileSpreadsheet, Building2, TrendingUp, Users, CheckCircle, Database,
  BarChart3, Shield, AlertTriangle, MonitorDot,
};

const STAGE_COLORS: Record<string, { bg: string; border: string; dot: string; text: string }> = {
  raw: { bg: "bg-amber-950/20", border: "border-amber-900/40", dot: "bg-amber-500", text: "text-amber-400" },
  silver: { bg: "bg-slate-950/20", border: "border-slate-700/40", dot: "bg-slate-400", text: "text-slate-300" },
  gold: { bg: "bg-yellow-950/20", border: "border-yellow-900/40", dot: "bg-yellow-500", text: "text-yellow-400" },
  consumption: { bg: "bg-blue-950/20", border: "border-blue-900/40", dot: "bg-blue-500", text: "text-blue-400" },
};

const STAGE_TAGLINES: Record<string, string> = {
  raw: "Untouched data — exactly as captured from source systems",
  silver: "Cleansed, validated, conformed — schema-aligned & deduplicated",
  gold: "Business aggregates — query-ready KPIs and rollups",
  consumption: "Reports, dashboards & agent-served downstream consumers",
};

const SOURCE_BADGES: Record<string, { color: string; label: string }> = {
  "Spreadsheet Import": { color: "bg-green-900/40 text-green-400", label: "Spreadsheet" },
  "Core Banking": { color: "bg-blue-900/40 text-blue-400", label: "Core Banking" },
  "Market Data Feed": { color: "bg-amber-900/40 text-amber-400", label: "Market Data" },
  "Derived": { color: "bg-zinc-800/60 text-zinc-400", label: "Derived" },
};

interface Props {
  stages: any[];
  diffs: any[];
}

export function MedallionGrid({ stages, diffs }: Props) {
  const diffMap = new Map(diffs.map((d: any) => [d.table, d]));

  // Add consumption as a virtual 4th stage
  const allStages = [
    ...stages,
    {
      key: "consumption",
      label: "Consumption",
      tables: [
        { label: "Board Reports", schema_name: "reports", source: "Derived", description: "Generated board-ready KPI reports and dashboards", icon: "MonitorDot", row_count: 0 },
      ],
    },
  ];

  return (
    <div className="flex-1 grid grid-cols-4 gap-3 px-4 pb-4 auto-rows-fr">
      {allStages.map((stage: any) => {
        const colors = STAGE_COLORS[stage.key] || STAGE_COLORS.consumption;
        return (
          <div key={stage.key} className={`rounded-xl border ${colors.border} ${colors.bg} p-3 flex flex-col`}>
            <div className="flex items-center gap-2 mb-1">
              <span className={`w-2.5 h-2.5 rounded-full ${colors.dot}`} />
              <span className={`text-[10px] uppercase tracking-[0.15em] font-bold ${colors.text}`}>{stage.label}</span>
              <span className="ml-auto text-[10px] text-[#555]">
                {stage.tables.reduce((s: number, t: any) => s + (t.row_count || 0), 0).toLocaleString()} rows · {stage.tables.length} tables
              </span>
            </div>
            <p className="text-[10px] text-[#555] mb-3 italic">{STAGE_TAGLINES[stage.key]}</p>
            <div className="space-y-2 flex-1">
              {stage.tables.map((table: any) => {
                const Icon = ICONS[table.icon] || Database;
                const diff = diffMap.get(table.schema_name);
                const badge = SOURCE_BADGES[table.source] || SOURCE_BADGES["Derived"];
                const hasIncident = diff && diff.changed > 0;
                return (
                  <div key={table.schema_name} className="rounded-lg border border-[#1e1e2a] bg-[#08080d] p-2.5 hover:border-[#2a2a3a] transition-colors cursor-pointer">
                    <div className="flex items-center gap-2">
                      <Icon size={14} className="text-[#888]" />
                      <span className="text-xs font-medium text-white">{table.label}</span>
                      <span className={`w-1.5 h-1.5 rounded-full ${hasIncident ? "bg-red-500 animate-pulse-dot" : "bg-emerald-500"}`} />
                      <span className="ml-auto text-[10px] text-[#555]">{(table.row_count || 0).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${badge.color}`}>{badge.label}</span>
                      <span className="text-[10px] text-[#555] font-mono">{stage.key === "raw" ? "main" : stage.key}.{table.schema_name}</span>
                    </div>
                    <p className="mt-1 text-[10px] text-[#555] line-clamp-2">{table.description}</p>
                    {diff && (
                      <div className="mt-1.5 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse-dot" />
                        <span className="text-[10px] text-amber-400 font-medium animate-slam">{diff.added + diff.changed + diff.removed}</span>
                        <span className="text-[9px] text-[#555]">
                          {diff.added > 0 && `+${diff.added} `}
                          {diff.changed > 0 && `~${diff.changed} `}
                          {diff.removed > 0 && `−${diff.removed}`}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
