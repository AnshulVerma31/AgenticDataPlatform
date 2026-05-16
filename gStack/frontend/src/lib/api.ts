const BASE = "";

export async function fetchApi<T>(path: string, opts?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...opts,
  });
  if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`);
  return res.json();
}

export const api = {
  health: () => fetchApi<any>("/api/health"),
  stagesOverview: () => fetchApi<any>("/api/stages/overview"),
  stageTable: (stage: string, table: string) => fetchApi<any>(`/api/stages/${stage}/${table}`),
  snapshot: () => fetchApi<any>("/api/stages/snapshot", { method: "POST" }),
  disrupt: (body?: any) => fetchApi<any>("/api/stages/disrupt", { method: "POST", body: JSON.stringify(body || {}) }),
  rebuild: () => fetchApi<any>("/api/stages/rebuild", { method: "POST" }),
  diff: () => fetchApi<any>("/api/stages/diff"),
  semanticModels: () => fetchApi<any>("/api/semantic-layer/models"),
  semanticSources: () => fetchApi<any>("/api/semantic-layer"),
  semanticSource: (s: string) => fetchApi<any>(`/api/semantic-layer/${s}`),
  interpret: (text: string) => fetchApi<any>("/api/semantic-layer/interpret", { method: "POST", body: JSON.stringify({ text }) }),
  kpis: () => fetchApi<any>("/api/kpis"),
  createKpi: (body: any) => fetchApi<any>("/api/kpis", { method: "POST", body: JSON.stringify(body) }),
  generatePipeline: (id: string) => fetchApi<any>(`/api/kpis/${id}/pipeline`, { method: "POST" }),
  scoreKpi: (id: string) => fetchApi<any>(`/api/kpis/${id}/score`, { method: "POST" }),
  generateReport: (id: string) => fetchApi<any>(`/api/kpis/${id}/report`, { method: "POST" }),
  deleteKpi: (id: string) => fetchApi<any>(`/api/kpis/${id}`, { method: "DELETE" }),
  pipelines: () => fetchApi<any>("/api/pipelines"),
  models: () => fetchApi<any>("/api/models"),
  contracts: () => fetchApi<any>("/api/contracts"),
  audit: () => fetchApi<any>("/api/audit"),
  agents: () => fetchApi<any>("/api/agents"),
  demoReset: () => fetchApi<any>("/api/demo/reset", { method: "POST" }),
};
