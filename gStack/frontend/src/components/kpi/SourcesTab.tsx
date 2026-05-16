"use client";

import { useState, useEffect } from "react";
import { Save } from "lucide-react";
import { api } from "@/lib/api";

export function SourcesTab() {
  const [sources, setSources] = useState<any[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [sourceData, setSourceData] = useState<any>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.semanticSources().then((d) => {
      setSources(d.sources);
      if (d.sources.length && !selected) setSelected(d.sources[0].source);
    });
  }, [selected]);

  useEffect(() => {
    if (selected) {
      api.semanticSource(selected).then(setSourceData);
    }
  }, [selected]);

  const handleSave = async () => {
    if (!selected || !sourceData) return;
    setSaving(true);
    try {
      await fetch(`/api/semantic-layer/${selected}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sourceData),
      });
    } finally {
      setSaving(false);
    }
  };

  if (!sourceData) return <div className="p-6 text-[#555]">Loading...</div>;

  return (
    <div className="flex h-full">
      {/* Source list */}
      <div className="w-48 border-r border-[#1e1e2a] p-3 space-y-1">
        {sources.map((src) => (
          <button
            key={src.source}
            onClick={() => setSelected(src.source)}
            className={`w-full text-left px-3 py-2 rounded text-xs ${selected === src.source ? "bg-[#1e1e2a] text-white" : "text-[#888] hover:text-white"}`}
          >
            {src.label}
          </button>
        ))}
      </div>

      {/* Editor */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-white">{sourceData.label || selected}</h3>
          <button onClick={handleSave} disabled={saving} className="flex items-center gap-1 px-3 py-1.5 rounded bg-blue-600 text-white text-xs hover:bg-blue-500 disabled:opacity-50">
            <Save size={12} /> {saving ? "Saving..." : "Save"}
          </button>
        </div>

        {sourceData.tables?.map((table: any, tableIdx: number) => (
          <div key={table.name} className="mb-6 rounded-lg border border-[#1e1e2a] bg-[#08080d] p-4">
            <div className="text-xs font-medium text-white mb-1">{table.name}</div>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="text-[9px] uppercase tracking-wider text-[#555]">Description</label>
                <input
                  value={table.description || ""}
                  onChange={(e) => {
                    const updated = { ...sourceData };
                    updated.tables[tableIdx].description = e.target.value;
                    setSourceData(updated);
                  }}
                  className="w-full mt-0.5 px-2 py-1 rounded border border-[#1e1e2a] bg-[#0a0a0f] text-[10px] text-white"
                />
              </div>
              <div>
                <label className="text-[9px] uppercase tracking-wider text-[#555]">Business Owner</label>
                <input
                  value={table.business_owner || ""}
                  onChange={(e) => {
                    const updated = { ...sourceData };
                    updated.tables[tableIdx].business_owner = e.target.value;
                    setSourceData(updated);
                  }}
                  className="w-full mt-0.5 px-2 py-1 rounded border border-[#1e1e2a] bg-[#0a0a0f] text-[10px] text-white"
                />
              </div>
            </div>
            <div className="text-[9px] uppercase tracking-wider text-[#555] mb-1">Columns</div>
            <div className="space-y-1">
              {Object.entries(table.columns || {}).map(([colName, col]: [string, any]) => (
                <div key={colName} className="flex items-center gap-2 text-[10px]">
                  <span className="font-mono text-white w-36">{colName}</span>
                  <span className="text-[#555] w-20">{col.type}</span>
                  <input
                    value={col.description || ""}
                    onChange={(e) => {
                      const updated = { ...sourceData };
                      updated.tables[tableIdx].columns[colName].description = e.target.value;
                      setSourceData(updated);
                    }}
                    className="flex-1 px-1 py-0.5 rounded border border-[#1e1e2a] bg-[#0a0a0f] text-[10px] text-[#888]"
                  />
                  <span className="text-[9px] text-[#555]">{col.tags?.join(", ")}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
