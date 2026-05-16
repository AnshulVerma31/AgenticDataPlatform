"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Check, FileText, Cpu, BarChart3, Send } from "lucide-react";
import { api } from "@/lib/api";
import { useEventStore } from "@/stores/event-store";

const JOURNEY_STEPS = [
  { num: 1, label: "Describe", icon: FileText, desc: "Define your KPI in natural language" },
  { num: 2, label: "Pipeline", icon: Cpu, desc: "Generate transform SQL and tests" },
  { num: 3, label: "Score", icon: BarChart3, desc: "Evaluate across 4 dimensions" },
  { num: 4, label: "Publish", icon: Send, desc: "Generate board-ready HTML report" },
];

export function BuildTab() {
  const [kpis, setKpis] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [nlText, setNlText] = useState("");
  const [reasoning, setReasoning] = useState<any>(null);
  const [reasoningSteps, setReasoningSteps] = useState<string[]>([]);
  const [interpreting, setInterpreting] = useState(false);
  const [step, setStep] = useState(1);
  const [pipelineResult, setPipelineResult] = useState<any>(null);
  const [scoreResult, setScoreResult] = useState<any>(null);
  const [reportResult, setReportResult] = useState<any>(null);

  // Form state
  const [name, setName] = useState("");
  const [threshold, setThreshold] = useState("0.95");
  const [formula, setFormula] = useState("");
  const [domain, setDomain] = useState("general");
  const [piiFields, setPiiFields] = useState("");
  const [sources, setSources] = useState("");

  const events = useEventStore((s) => s.events);

  useEffect(() => { loadKpis(); }, []);

  // Listen for interpreter progress
  useEffect(() => {
    const interpreterEvents = events.filter(
      (e) => e.type === "interpreter_progress" && reasoning?.session_id && (e.data as any).session_id === reasoning.session_id
    );
    const latest = interpreterEvents[interpreterEvents.length - 1];
    if (latest) {
      const data = latest.data as any;
      if (data.step) setReasoningSteps((prev) => [...prev, data.step]);
      if (data.done) {
        setInterpreting(false);
        if (data.result) {
          setReasoning((prev: any) => ({ ...prev, ...data.result }));
          // Auto-populate form
          if (data.result.matched_tables?.length) {
            setSources(data.result.matched_tables.map((t: any) => `${t.source}.${t.table}`).join(", "));
          }
          if (data.result.term_mappings?.length) {
            const inferred = data.result.term_mappings[0]?.user_term || "";
            if (!name) setName(inferred);
          }
        }
      }
    }
  }, [events, reasoning?.session_id, name]);

  const loadKpis = async () => {
    const data = await api.kpis();
    setKpis(data.kpis);
  };

  const handleAnalyze = async () => {
    setInterpreting(true);
    setReasoningSteps([]);
    const result = await api.interpret(nlText);
    setReasoning(result);
  };

  const handleCreate = async () => {
    const kpi = await api.createKpi({
      name,
      description: nlText,
      formula,
      threshold: parseFloat(threshold),
      domain,
      sources: sources.split(",").map((s) => s.trim()).filter(Boolean),
      pii_fields: piiFields.split(",").map((s) => s.trim()).filter(Boolean),
    });
    setSelected(kpi);
    setStep(2);
    loadKpis();
  };

  const handlePipeline = async () => {
    if (!selected) return;
    const result = await api.generatePipeline(selected.id);
    setPipelineResult(result);
    setStep(3);
  };

  const handleScore = async () => {
    if (!selected) return;
    const result = await api.scoreKpi(selected.id);
    setScoreResult(result);
    setStep(4);
  };

  const handleReport = async () => {
    if (!selected) return;
    const result = await api.generateReport(selected.id);
    setReportResult(result);
  };

  const handleDelete = async (id: string) => {
    await api.deleteKpi(id);
    if (selected?.id === id) setSelected(null);
    loadKpis();
  };

  const completedStep = selected ? (reportResult ? 4 : scoreResult ? 3 : pipelineResult ? 2 : 1) : 0;

  return (
    <div className="flex h-full">
      {/* Left sidebar */}
      <div className="w-64 border-r border-[#1e1e2a] p-3 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] uppercase tracking-[0.15em] text-[#555] font-bold">Reports</span>
          <button onClick={() => { setSelected(null); setStep(1); setPipelineResult(null); setScoreResult(null); setReportResult(null); }} className="text-[10px] text-blue-400 hover:text-blue-300">
            <Plus size={12} />
          </button>
        </div>
        <div className="flex-1 space-y-2 overflow-y-auto">
          {kpis.map((kpi) => (
            <div
              key={kpi.id}
              onClick={() => setSelected(kpi)}
              className={`p-2 rounded border cursor-pointer ${selected?.id === kpi.id ? "border-blue-600 bg-blue-950/20" : "border-[#1e1e2a] hover:border-[#2a2a3a]"}`}
            >
              <div className="text-xs font-medium text-white truncate">{kpi.name}</div>
              {kpi.formula && <div className="text-[10px] font-mono text-[#555] truncate mt-0.5">{kpi.formula}</div>}
              <div className="flex items-center gap-1 mt-1">
                <span className="px-1 py-0.5 rounded text-[9px] bg-[#1e1e2a] text-[#888]">{kpi.domain}</span>
                {kpi.last_score != null && (
                  <span className={`px-1 py-0.5 rounded text-[9px] ${kpi.last_score >= 80 ? "bg-emerald-900/40 text-emerald-400" : "bg-amber-900/40 text-amber-400"}`}>
                    {kpi.last_score}/100
                  </span>
                )}
              </div>
              <button onClick={(e) => { e.stopPropagation(); handleDelete(kpi.id); }} className="mt-1 text-[10px] text-red-400 hover:text-red-300">
                <Trash2 size={10} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 p-6 overflow-y-auto max-w-3xl mx-auto">
        {/* Journey Diagram */}
        <div className="mb-8">
          <div className="text-[10px] uppercase tracking-[0.15em] text-[#555] mb-3">
            Build Journey · {Math.round((completedStep / 4) * 100)}% complete
          </div>
          <div className="grid grid-cols-4 gap-3 relative">
            {JOURNEY_STEPS.map((s) => {
              const Icon = s.icon;
              const isComplete = completedStep >= s.num;
              const isCurrent = step === s.num;
              return (
                <div key={s.num} className={`rounded-lg border p-3 ${isCurrent ? "border-blue-600 bg-blue-950/20" : isComplete ? "border-emerald-800 bg-emerald-950/10" : "border-[#1e1e2a]"}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${isCurrent ? "bg-blue-600" : isComplete ? "bg-emerald-900/40" : "bg-[#1e1e2a]"}`}>
                    {isComplete ? <Check size={14} className="text-emerald-400" /> : <span className="text-xs text-white">{s.num}</span>}
                  </div>
                  <div className="text-xs font-medium text-white">{s.label}</div>
                  <div className="text-[10px] text-[#555] mt-0.5">{s.desc}</div>
                  {isCurrent && <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-[9px] bg-blue-900/40 text-blue-400 animate-pulse-dot">In progress</span>}
                  {isComplete && <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-[9px] bg-emerald-900/40 text-emerald-400">Complete</span>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 1: Describe */}
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-white">Describe your report</h3>
            <textarea
              value={nlText}
              onChange={(e) => setNlText(e.target.value)}
              placeholder="e.g. % of T+2 settlement positions where the counterparty has a valid KYC record"
              className="w-full h-24 px-3 py-2 rounded-lg border border-[#1e1e2a] bg-[#08080d] text-sm text-white placeholder-[#555] resize-none focus:outline-none focus:border-blue-600"
            />
            <button onClick={handleAnalyze} disabled={!nlText || interpreting} className="px-4 py-2 rounded bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 disabled:opacity-50">
              {interpreting ? "Analyzing..." : "Analyze"}
            </button>

            {/* Reasoning Panel */}
            {(reasoningSteps.length > 0 || reasoning?.matched_tables) && (
              <div className="rounded-lg border border-[#1e1e2a] bg-[#08080d] p-4 space-y-3">
                {reasoningSteps.length > 0 && (
                  <div className="space-y-1">
                    {reasoningSteps.map((s, i) => (
                      <div key={i} className="text-[11px] text-[#888]">→ {s}</div>
                    ))}
                  </div>
                )}
                {reasoning?.matched_tables && (
                  <>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-[#555] mb-1">Sources resolved</div>
                      {reasoning.matched_tables.map((t: any, i: number) => (
                        <div key={i} className="text-[11px] text-white">{t.source}.{t.table}</div>
                      ))}
                    </div>
                    {reasoning.term_mappings?.length > 0 && (
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-[#555] mb-1">Term mapping</div>
                        {reasoning.term_mappings.map((t: any, i: number) => (
                          <div key={i} className="text-[11px] text-[#888]">&ldquo;{t.user_term || t.term}&rdquo; → <span className="text-white font-mono">{t.resolved || t.column}</span></div>
                        ))}
                      </div>
                    )}
                    {reasoning.join_paths?.length > 0 && (
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-[#555] mb-1">Join path</div>
                        {reasoning.join_paths.map((j: any, i: number) => (
                          <div key={i} className="text-[11px] text-[#888] font-mono">{j.from} → {j.to}</div>
                        ))}
                      </div>
                    )}
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-medium ${
                      reasoning.confidence === "HIGH" ? "bg-emerald-900/40 text-emerald-400" :
                      reasoning.confidence === "MEDIUM" ? "bg-yellow-900/40 text-yellow-400" :
                      "bg-red-900/40 text-red-400"
                    }`}>
                      {reasoning.confidence}{reasoning.fallback ? " · keyword fallback" : ""}
                    </span>
                  </>
                )}
              </div>
            )}

            {/* Form */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#555]">Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} className="w-full mt-1 px-2 py-1.5 rounded border border-[#1e1e2a] bg-[#08080d] text-xs text-white focus:outline-none focus:border-blue-600" />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#555]">Threshold</label>
                <input value={threshold} onChange={(e) => setThreshold(e.target.value)} className="w-full mt-1 px-2 py-1.5 rounded border border-[#1e1e2a] bg-[#08080d] text-xs text-white focus:outline-none focus:border-blue-600" />
              </div>
              <div className="col-span-2">
                <label className="text-[10px] uppercase tracking-wider text-[#555]">
                  Formula {reasoning?.matched_tables && <span className="text-blue-400 normal-case">← resolved by semantic layer</span>}
                </label>
                <input value={formula} onChange={(e) => setFormula(e.target.value)} className="w-full mt-1 px-2 py-1.5 rounded border border-[#1e1e2a] bg-[#08080d] text-xs text-white font-mono focus:outline-none focus:border-blue-600" />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#555]">Domain</label>
                <input value={domain} onChange={(e) => setDomain(e.target.value)} className="w-full mt-1 px-2 py-1.5 rounded border border-[#1e1e2a] bg-[#08080d] text-xs text-white focus:outline-none focus:border-blue-600" />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#555]">PII Fields</label>
                <input value={piiFields} onChange={(e) => setPiiFields(e.target.value)} placeholder="comma-separated" className="w-full mt-1 px-2 py-1.5 rounded border border-[#1e1e2a] bg-[#08080d] text-xs text-white focus:outline-none focus:border-blue-600" />
              </div>
              <div className="col-span-2">
                <label className="text-[10px] uppercase tracking-wider text-[#555]">
                  Data Sources {reasoning?.matched_tables && <span className="text-blue-400 normal-case">← inferred from matched tables</span>}
                </label>
                <input value={sources} onChange={(e) => setSources(e.target.value)} className="w-full mt-1 px-2 py-1.5 rounded border border-[#1e1e2a] bg-[#08080d] text-xs text-white font-mono focus:outline-none focus:border-blue-600" />
              </div>
            </div>
            <button onClick={handleCreate} disabled={!name} className="mt-3 px-4 py-2 rounded bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 disabled:opacity-50">
              Create KPI
            </button>
          </div>
        )}

        {/* Step 2: Pipeline */}
        {step === 2 && (
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-white">Generate Pipeline</h3>
            <p className="text-xs text-[#888]">Creates transform.sql, pipeline.py, and test_pipeline.py for &ldquo;{selected?.name}&rdquo;</p>
            <button onClick={handlePipeline} className="px-4 py-2 rounded bg-blue-600 text-white text-sm font-medium hover:bg-blue-500">
              Generate Pipeline
            </button>
            {pipelineResult && (
              <div className="rounded-lg border border-emerald-800 bg-emerald-950/10 p-3">
                <div className="text-xs text-emerald-400 font-medium">Pipeline Generated</div>
                <div className="mt-1 text-[11px] text-[#888]">Files: {pipelineResult.files.join(", ")}</div>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Score */}
        {step === 3 && (
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-white">Score KPI</h3>
            <p className="text-xs text-[#888]">Evaluate across schema conformance, test coverage, lineage, and governance</p>
            <button onClick={handleScore} className="px-4 py-2 rounded bg-blue-600 text-white text-sm font-medium hover:bg-blue-500">
              Score
            </button>
            {scoreResult && (
              <div className="rounded-lg border border-[#1e1e2a] bg-[#08080d] p-4">
                <div className={`text-4xl font-bold ${scoreResult.color === "green" ? "text-emerald-400" : scoreResult.color === "amber" ? "text-amber-400" : "text-red-400"}`}>
                  {scoreResult.total}/100
                </div>
                <div className="mt-3 space-y-2">
                  {scoreResult.dimensions.map((d: any) => (
                    <div key={d.name} className="flex items-center gap-2">
                      <span className="text-[10px] text-[#555] w-32">{d.name}</span>
                      <div className="flex-1 h-1.5 rounded bg-[#1e1e2a]">
                        <div className={`h-full rounded ${d.score === d.max_score ? "bg-emerald-500" : "bg-amber-500"}`} style={{ width: `${(d.score / d.max_score) * 100}%` }} />
                      </div>
                      <span className="text-[10px] text-[#888]">{d.score}/{d.max_score}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Publish */}
        {step === 4 && (
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-white">Publish Report</h3>
            <p className="text-xs text-[#888]">Generate board-ready HTML report with score and governance metadata</p>
            <button onClick={handleReport} className="px-4 py-2 rounded bg-blue-600 text-white text-sm font-medium hover:bg-blue-500">
              Generate Report
            </button>
            {reportResult && (
              <div className="rounded-lg border border-emerald-800 bg-emerald-950/10 p-3 flex items-center gap-3">
                <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-900/40 text-emerald-400">{reportResult.score}/100</span>
                <span className="text-xs text-white">Report generated</span>
                <a href={reportResult.url} target="_blank" rel="noopener" className="text-xs text-blue-400 hover:text-blue-300 underline ml-auto">Open →</a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
