"use client";

import { useState } from "react";
import { BuildTab } from "@/components/kpi/BuildTab";
import { ModelsTab } from "@/components/kpi/ModelsTab";
import { CatalogTab } from "@/components/kpi/CatalogTab";
import { SourcesTab } from "@/components/kpi/SourcesTab";

const TABS = ["Build", "Models", "Catalog", "Sources"] as const;

export default function KpiPage() {
  const [tab, setTab] = useState<typeof TABS[number]>("Build");

  return (
    <div className="flex flex-col h-full">
      <div className="flex border-b border-[#1e1e2a] px-4">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              tab === t
                ? "border-blue-500 text-white"
                : "border-transparent text-[#888] hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-auto">
        {tab === "Build" && <BuildTab />}
        {tab === "Models" && <ModelsTab />}
        {tab === "Catalog" && <CatalogTab />}
        {tab === "Sources" && <SourcesTab />}
      </div>
    </div>
  );
}
