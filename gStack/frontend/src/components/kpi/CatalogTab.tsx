"use client";

import { useState, useEffect } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";
import { api } from "@/lib/api";

const TAG_COLORS: Record<string, string> = {
  metric: "bg-blue-900/40 text-blue-400",
  fact: "bg-sky-900/40 text-sky-400",
  join_key: "bg-purple-900/40 text-purple-400",
  pii: "bg-red-900/40 text-red-400",
  dimension: "bg-zinc-800 text-zinc-400",
  nullable: "bg-zinc-800 text-zinc-400",
  dirty: "bg-orange-900/40 text-orange-400",
};

export function CatalogTab() {
  const [sources, setSources] = useState<any[]>([]);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [sourceData, setSourceData] = useState<Record<string, any>>({});

  useEffect(() => {
    api.semanticSources().then((d) => setSources(d.sources));
  }, []);

  const toggleSource = async (source: string) => {
    setExpanded((prev) => ({ ...prev, [source]: !prev[source] }));
    if (!sourceData[source]) {
      const data = await api.semanticSource(source);
      setSourceData((prev) => ({ ...prev, [source]: data }));
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-sm font-medium text-white mb-4">Semantic Catalog</h2>
      <div className="space-y-2">
        {sources.map((src) => {
          const isOpen = expanded[src.source];
          const data = sourceData[src.source];
          return (
            <div key={src.source} className="rounded-lg border border-[#1e1e2a] bg-[#08080d]">
              <button
                onClick={() => toggleSource(src.source)}
                className="w-full flex items-center gap-2 p-3 text-left"
              >
                {isOpen ? <ChevronDown size={14} className="text-[#555]" /> : <ChevronRight size={14} className="text-[#555]" />}
                <span className="text-xs font-medium text-white">{src.label}</span>
                <span className="text-[10px] text-[#555]">{src.table_count} tables</span>
                <span className="text-[10px] text-[#555] ml-auto">{src.description}</span>
              </button>
              {isOpen && data?.tables && (
                <div className="border-t border-[#1e1e2a] p-3 space-y-3">
                  {data.tables.map((table: any) => (
                    <div key={table.name} className="pl-4">
                      <div className="text-xs font-medium text-white">{table.name}</div>
                      <div className="text-[10px] text-[#555]">{table.description}</div>
                      <div className="mt-2 space-y-1">
                        {Object.entries(table.columns || {}).map(([colName, col]: [string, any]) => (
                          <div key={colName} className="flex items-center gap-2 text-[10px]">
                            <span className="text-white font-mono w-40">{colName}</span>
                            <span className="text-[#555] w-24">{col.type}</span>
                            <span className="text-[#888]">{col.business_term}</span>
                            <div className="flex gap-0.5 ml-auto">
                              {col.tags?.map((tag: string) => (
                                <span key={tag} className={`px-1 py-0.5 rounded text-[8px] ${TAG_COLORS[tag] || "bg-zinc-800 text-zinc-400"}`}>{tag}</span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
