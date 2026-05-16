"use client";

import { useEffect, useRef, useState } from "react";
import {
  FileSpreadsheet, Building2, TrendingUp, Users, CheckCircle, Database,
  BarChart3, Shield, AlertTriangle, MonitorDot, Bot
} from "lucide-react";

const ICONS: Record<string, any> = {
  FileSpreadsheet, Building2, TrendingUp, Users, CheckCircle, Database,
  BarChart3, Shield, AlertTriangle, MonitorDot,
};

const STAGE_COLORS: Record<string, { bg: string; border: string; dot: string; text: string; halo: string }> = {
  raw: { bg: "bg-amber-950/20", border: "border-amber-900/40", dot: "bg-amber-500", text: "text-amber-400", halo: "ring-2 ring-amber-500/50 shadow-lg shadow-amber-500/20" },
  silver: { bg: "bg-slate-950/20", border: "border-slate-700/40", dot: "bg-slate-400", text: "text-slate-300", halo: "ring-2 ring-slate-400/50 shadow-lg shadow-slate-400/20" },
  gold: { bg: "bg-yellow-950/20", border: "border-yellow-900/40", dot: "bg-yellow-500", text: "text-yellow-400", halo: "ring-2 ring-yellow-500/50 shadow-lg shadow-yellow-500/20" },
  consumption: { bg: "bg-blue-950/20", border: "border-blue-900/40", dot: "bg-blue-500", text: "text-blue-400", halo: "ring-2 ring-blue-500/50 shadow-lg shadow-blue-500/20" },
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
  activeStage?: string | null;
}

function AnimatedCount({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    if (value === prevRef.current) return;
    const start = prevRef.current;
    const diff = value - start;
    const steps = 15;
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setDisplay(Math.round(start + (diff * step) / steps));
      if (step >= steps) { clearInterval(interval); setDisplay(value); }
    }, 30);
    prevRef.current = value;
    return () => clearInterval(interval);
  }, [value]);

  return <>{display.toLocaleString()}</>;
}

export function MedallionGrid({ stages, diffs, activeStage }: Props) {
  const diffMap = new Map(diffs.map((d: any) => [d.table, d]));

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
    <div className="absolute inset-0 grid grid-cols-4 gap-3 px-4 pb-4 auto-rows-fr">
      {allStages.map((stage: any) => {
        const colors = STAGE_COLORS[stage.key] || STAGE_COLORS.consumption;
        const isActive = activeStage === stage.key;
        const isDimmed = activeStage && !isActive;
        return (
          <div
            key={stage.key}
            className={`rounded-xl border ${colors.border} ${colors.bg} p-3 flex flex-col transition-all duration-500 ${
              isActive ? colors.halo : ""
            } ${isDimmed ? "opacity-40" : "opacity-100"}`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className={`w-2.5 h-2.5 rounded-full ${colors.dot} ${isActive ? "animate-pulse" : ""}`} />
              <span className={`text-[10px] uppercase tracking-[0.15em] font-bold ${colors.text}`}>{stage.label}</span>
              {isActive && <Bot size={12} className={`${colors.text} animate-pulse`} />}
              <span className="ml-auto text-[10px] text-[#555]">
                <AnimatedCount value={stage.tables.reduce((s: number, t: any) => s + (t.row_count || 0), 0)} /> rows · {stage.tables.length} tables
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
                  <div key={table.schema_name} className={`rounded-lg border bg-[#08080d] p-2.5 hover:border-[#2a2a3a] transition-all cursor-pointer ${
                    hasIncident ? "border-red-900/50" : "border-[#1e1e2a]"
                  }`}>
                    <div className="flex items-center gap-2">
                      <Icon size={14} className="text-[#888]" />
                      <span className="text-xs font-medium text-white">{table.label}</span>
                      <span className={`w-1.5 h-1.5 rounded-full ${hasIncident ? "bg-red-500 animate-pulse-dot" : "bg-emerald-500"}`} />
                      <span className="ml-auto text-[10px] text-[#555]">
                        <AnimatedCount value={table.row_count || 0} />
                      </span>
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
