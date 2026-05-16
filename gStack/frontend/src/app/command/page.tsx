"use client";

import { useEffect, useState, useCallback } from "react";
import { api } from "@/lib/api";
import { SourceStrip } from "@/components/pipeline/SourceStrip";
import { MedallionGrid } from "@/components/pipeline/MedallionGrid";
import { PipelineToolbar } from "@/components/pipeline/PipelineToolbar";
import { Legend } from "@/components/pipeline/Legend";
import { NarrativeOverlay } from "@/components/pipeline/NarrativeOverlay";

export default function CommandPage() {
  const [stages, setStages] = useState<any[]>([]);
  const [diffs, setDiffs] = useState<any[]>([]);
  const [hasSnapshot, setHasSnapshot] = useState(false);
  const [narrativeOpen, setNarrativeOpen] = useState(false);
  const [disruptionData, setDisruptionData] = useState<any>(null);

  const loadStages = useCallback(async () => {
    const data = await api.stagesOverview();
    setStages(data.stages);
  }, []);

  const loadDiffs = useCallback(async () => {
    const data = await api.diff();
    setDiffs(data.diffs);
    setHasSnapshot(data.has_snapshot);
  }, []);

  useEffect(() => {
    loadStages();
    loadDiffs();
  }, [loadStages, loadDiffs]);

  const handleSnapshot = async () => {
    await api.snapshot();
    setHasSnapshot(true);
    loadDiffs();
  };

  const handleRebuild = async () => {
    await api.rebuild();
    loadStages();
    loadDiffs();
  };

  const handleDisrupt = async () => {
    const result = await api.disrupt({});
    setDisruptionData(result);
    loadStages();
    loadDiffs();
  };

  const handleSimulate = async () => {
    await api.snapshot();
    const result = await api.disrupt({ rows_affected: 3 });
    setDisruptionData(result);
    setNarrativeOpen(true);
    loadStages();
    loadDiffs();
  };

  const totalChanges = diffs.reduce((sum: number, d: any) => sum + d.added + d.changed + d.removed, 0);

  return (
    <div className="flex flex-col h-full">
      <PipelineToolbar
        totalChanges={totalChanges}
        hasSnapshot={hasSnapshot}
        onSnapshot={handleSnapshot}
        onRebuild={handleRebuild}
        onDisrupt={handleDisrupt}
        onSimulate={handleSimulate}
        onClearDiffs={() => { setDiffs([]); setHasSnapshot(false); }}
      />
      <SourceStrip totalIssues={totalChanges} />
      <div className="px-4 py-2 flex items-center justify-between text-[10px] uppercase tracking-[0.15em] text-[#555]">
        <span>Ingest</span>
        <span>→</span>
        <span>Conform</span>
        <span>→</span>
        <span>Aggregate</span>
        <span>→</span>
        <span>Publish</span>
      </div>
      <MedallionGrid stages={stages} diffs={diffs} />
      <Legend />
      {narrativeOpen && (
        <NarrativeOverlay
          disruption={disruptionData}
          onClose={() => { setNarrativeOpen(false); loadStages(); loadDiffs(); }}
          onRebuild={handleRebuild}
        />
      )}
    </div>
  );
}
