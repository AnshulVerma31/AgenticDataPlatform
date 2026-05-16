"use client";

import { useState, useEffect } from "react";
import { Users, Activity, BookMarked, TrendingUp, Network, Bot, Shield } from "lucide-react";
import { api } from "@/lib/api";

const KIND_CONFIG: Record<string, { icon: any; color: string; tagline: string }> = {
  master: { icon: Users, color: "blue", tagline: "Slow-changing entities — the source of truth" },
  transactional: { icon: Activity, color: "amber", tagline: "Time-stamped events and facts" },
  reference: { icon: BookMarked, color: "purple", tagline: "Lookup tables — codes, calendars, classifications" },
  derived: { icon: TrendingUp, color: "yellow", tagline: "Computed silver/gold tables built by pipelines" },
  external: { icon: Network, color: "green", tagline: "Streamed snapshots from outside systems" },
};

const SEVERITY_COLORS: Record<string, string> = {
  CRITICAL: "bg-red-900/40 text-red-400",
  HIGH: "bg-orange-900/40 text-orange-400",
  MEDIUM: "bg-yellow-900/40 text-yellow-400",
  LOW: "bg-zinc-800 text-zinc-400",
};

type Section = "entities" | "rules" | "ontology" | "relationships";

export function ModelsTab() {
  const [data, setData] = useState<any>(null);
  const [section, setSection] = useState<Section>("entities");
  const [kindFilter, setKindFilter] = useState<string>("all");

  useEffect(() => {
    api.semanticModels().then(setData);
  }, []);

  if (!data) return <div className="p-6 text-[#555]">Loading...</div>;

  const sections: { key: Section; label: string; count: number }[] = [
    { key: "entities", label: "Entities", count: data.summary.entity_count },
    { key: "rules", label: "Rules", count: data.summary.rule_count },
    { key: "ontology", label: "Ontology", count: data.summary.concept_count },
    { key: "relationships", label: "Relationships", count: data.summary.relationship_count },
  ];

  return (
    <div className="flex h-full">
      {/* Left nav */}
      <div className="w-48 border-r border-[#1e1e2a] p-3 space-y-1">
        {sections.map((s) => (
          <button
            key={s.key}
            onClick={() => setSection(s.key)}
            className={`w-full flex items-center justify-between px-3 py-2 rounded text-sm ${section === s.key ? "bg-[#1e1e2a] text-white" : "text-[#888] hover:text-white"}`}
          >
            <span>{s.label}</span>
            <span className="text-[10px] text-[#555]">{s.count}</span>
          </button>
        ))}
        {section === "entities" && (
          <div className="mt-4 pt-3 border-t border-[#1e1e2a]">
            <div className="text-[10px] uppercase tracking-wider text-[#555] mb-2">Filter by kind</div>
            <select
              value={kindFilter}
              onChange={(e) => setKindFilter(e.target.value)}
              className="w-full px-2 py-1 rounded border border-[#1e1e2a] bg-[#08080d] text-xs text-white"
            >
              <option value="all">All kinds</option>
              {Object.keys(KIND_CONFIG).map((k) => <option key={k} value={k}>{k}</option>)}
            </select>
          </div>
        )}
      </div>

      {/* Right content */}
      <div className="flex-1 p-4 overflow-y-auto">
        {section === "entities" && <EntitiesView data={data} filter={kindFilter} />}
        {section === "rules" && <RulesView rules={data.rules} />}
        {section === "ontology" && <OntologyView ontology={data.ontology} />}
        {section === "relationships" && <RelationshipsView relationships={data.relationships} />}
      </div>
    </div>
  );
}

function EntitiesView({ data, filter }: { data: any; filter: string }) {
  const kinds = filter === "all" ? Object.keys(KIND_CONFIG) : [filter];
  return (
    <div className="space-y-6">
      {kinds.map((kind) => {
        const config = KIND_CONFIG[kind];
        const entities = data.entities_by_kind[kind] || [];
        if (!entities.length) return null;
        const Icon = config.icon;
        return (
          <div key={kind} className={`rounded-xl border border-${config.color}-900/30 bg-${config.color}-950/10 p-4`}>
            <div className="flex items-center gap-2 mb-3">
              <Icon size={16} className={`text-${config.color}-400`} />
              <span className={`text-[10px] uppercase tracking-[0.15em] font-bold text-${config.color}-400`}>
                {kind.replace("_", " ")} Data
              </span>
              <span className="text-[10px] text-[#555]">{entities.length}</span>
              <span className="ml-auto text-[10px] text-[#555] italic">{config.tagline}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {entities.map((e: any) => (
                <div key={`${e.source}.${e.table}`} className="rounded-lg border border-[#1e1e2a] bg-[#08080d] p-3">
                  <div className="text-xs font-medium text-white">{e.table}</div>
                  <div className="text-[10px] font-mono text-[#555]">{e.source}.{e.table}</div>
                  <div className="text-[10px] text-[#888] mt-1">{e.row_count_estimate?.toLocaleString()} rows</div>
                  <p className="text-[10px] text-[#555] mt-1 line-clamp-2">{e.description}</p>
                  <div className="mt-2 grid grid-cols-2 gap-1 text-[9px] text-[#555]">
                    <span>Owner: {e.business_owner}</span>
                    <span>Grain: {e.grain}</span>
                    <span>PK: {e.primary_key}</span>
                    <span>Cols: {e.column_count} {e.pii_count > 0 && <span className="text-red-400">({e.pii_count} PII)</span>}</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {e.tags?.slice(0, 5).map((tag: string) => (
                      <span key={tag} className={`px-1 py-0.5 rounded text-[8px] ${
                        tag === "metric" ? "bg-blue-900/40 text-blue-400" :
                        tag === "pii" ? "bg-red-900/40 text-red-400" :
                        tag === "join_key" ? "bg-purple-900/40 text-purple-400" :
                        "bg-zinc-800 text-zinc-400"
                      }`}>{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function RulesView({ rules }: { rules: any[] }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {rules.map((rule: any) => (
        <div key={rule.id} className="rounded-lg border border-[#1e1e2a] bg-[#08080d] p-3">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${SEVERITY_COLORS[rule.severity]}`}>{rule.severity}</span>
            <span className="text-xs font-medium text-white">{rule.name}</span>
          </div>
          <div className="text-[10px] text-[#555] font-mono mb-1">{rule.id}</div>
          <div className="rounded bg-[#0a0a0f] border border-[#1e1e2a] p-2 mb-2">
            <code className="text-[10px] text-emerald-400 break-all">{rule.expression}</code>
          </div>
          <div className="grid grid-cols-3 gap-1 text-[9px] text-[#555]">
            <span>Kind: {rule.kind}</span>
            <span>Owner: {rule.owner}</span>
            <span className="flex items-center gap-0.5"><Bot size={8} /> {rule.enforced_by}</span>
          </div>
          <div className="text-[9px] text-[#555] mt-1">Applies to: {rule.applies_to?.join(", ")}</div>
          <p className="text-[10px] text-[#555] italic mt-2">{rule.rationale}</p>
        </div>
      ))}
    </div>
  );
}

function OntologyView({ ontology }: { ontology: any }) {
  const concepts = ontology.concepts || [];
  const taxonomies = ontology.taxonomies || [];

  // Build tree
  const roots = concepts.filter((c: any) => !c.is_a);
  const children = (parentId: string) => concepts.filter((c: any) => c.is_a === parentId);

  const renderConcept = (concept: any, depth: number = 0): React.ReactNode => {
    const kids = children(concept.id);
    return (
      <div key={concept.id} className={`${depth > 0 ? "ml-3 border-l border-[#1e1e2a] pl-3" : ""}`}>
        <div className="py-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-white">{concept.label}</span>
            <span className="text-[10px] font-mono text-[#555]">{concept.id}</span>
          </div>
          <p className="text-[10px] text-[#888] mt-0.5">{concept.definition}</p>
          {concept.synonyms?.length > 0 && (
            <div className="text-[9px] text-[#555] mt-0.5">also known as: {concept.synonyms.join(", ")}</div>
          )}
          {concept.lifecycle && (
            <div className="flex items-center gap-1 mt-1">
              {concept.lifecycle.map((l: string, i: number) => (
                <span key={l}>
                  <span className="px-1.5 py-0.5 rounded text-[9px] bg-[#1e1e2a] text-[#888]">{l}</span>
                  {i < concept.lifecycle.length - 1 && <span className="text-[#555] mx-0.5">›</span>}
                </span>
              ))}
            </div>
          )}
          {concept.instances?.length > 0 && (
            <div className="text-[9px] text-[#555] mt-0.5 font-mono">→ {concept.instances.join(", ")}</div>
          )}
        </div>
        {kids.map((child: any) => renderConcept(child, depth + 1))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs font-medium text-white mb-3">Concept Hierarchy</h3>
        <div className="rounded-lg border border-[#1e1e2a] bg-[#08080d] p-4">
          {roots.map((r: any) => renderConcept(r))}
        </div>
      </div>
      <div>
        <h3 className="text-xs font-medium text-white mb-3">Taxonomies</h3>
        <div className="grid grid-cols-2 gap-3">
          {taxonomies.map((tax: any) => (
            <div key={tax.id} className="rounded-lg border border-[#1e1e2a] bg-[#08080d] p-3">
              <div className="text-xs font-medium text-white">{tax.label}</div>
              <div className="text-[10px] text-[#555]">{tax.domain}</div>
              <div className="mt-2 space-y-1">
                {tax.values?.map((v: any) => (
                  <div key={v.code} className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-purple-900/30 text-purple-400">{v.code}</span>
                    <span className="text-[10px] text-[#888]">{v.label}</span>
                    <span className="text-[9px] text-[#555]">{v.description}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RelationshipsView({ relationships }: { relationships: any[] }) {
  return (
    <div className="space-y-2">
      {relationships.map((rel: any, i: number) => (
        <div key={i} className="flex items-center gap-3 p-3 rounded-lg border border-[#1e1e2a] bg-[#08080d]">
          <Network size={14} className="text-[#555]" />
          <span className="text-xs font-mono text-white">{rel.from_source}.{rel.from_table}.{rel.from_column}</span>
          <span className="text-[10px] text-[#555]">→</span>
          <span className="text-xs font-mono text-white">{rel.to}</span>
          <span className="px-1.5 py-0.5 rounded text-[9px] bg-[#1e1e2a] text-[#888]">{rel.type}</span>
          <span className="text-[10px] text-[#555] ml-auto">{rel.description}</span>
        </div>
      ))}
    </div>
  );
}
