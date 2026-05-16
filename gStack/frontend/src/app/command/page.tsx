"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { api } from "@/lib/api";
import { SourceStrip } from "@/components/pipeline/SourceStrip";
import { MedallionGrid } from "@/components/pipeline/MedallionGrid";
import { PipelineToolbar } from "@/components/pipeline/PipelineToolbar";
import { Legend } from "@/components/pipeline/Legend";
import { NarrativeOverlay } from "@/components/pipeline/NarrativeOverlay";
import { FlowParticles } from "@/components/pipeline/FlowParticles";
import { ActivityFeed } from "@/components/pipeline/ActivityFeed";
import { GovernanceGauge } from "@/components/pipeline/GovernanceGauge";

export default function CommandPage() {
  const [stages, setStages] = useState<any[]>([]);
  const [diffs, setDiffs] = useState<any[]>([]);
  const [hasSnapshot, setHasSnapshot] = useState(false);
  const [narrativeOpen, setNarrativeOpen] = useState(false);
  const [disruptionData, setDisruptionData] = useState<any>(null);
  const [autoPilot, setAutoPilot] = useState(false);
  const [activeStage, setActiveStage] = useState<string | null>(null);
  const [lastAction, setLastAction] = useState<string | null>(null);
  const [lastActionTime, setLastActionTime] = useState<number>(0);
  const autoPilotRef = useRef<NodeJS.Timeout | null>(null);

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

  const recordAction = (action: string) => {
    setLastAction(action);
    setLastActionTime(Date.now());
  };

  const handleSnapshot = async () => {
    await api.snapshot();
    setHasSnapshot(true);
    loadDiffs();
    recordAction("Snapshot captured");
  };

  const handleRebuild = async () => {
    setActiveStage("silver");
    await api.rebuild();
    setActiveStage("gold");
    setTimeout(() => setActiveStage(null), 1000);
    loadStages();
    loadDiffs();
    recordAction("Pipeline rebuilt");
  };

  const handleDisrupt = async () => {
    setActiveStage("raw");
    const result = await api.disrupt({});
    setDisruptionData(result);
    setTimeout(() => setActiveStage(null), 1500);
    loadStages();
    loadDiffs();
    recordAction(`Disruption: ${result.kind}`);
  };

  const handleSimulate = async () => {
    await api.snapshot();
    const result = await api.disrupt({ rows_affected: 3 });
    setDisruptionData(result);
    setNarrativeOpen(true);
    loadStages();
    loadDiffs();
    recordAction("Narrative started");
  };

  // Auto-pilot mode: run incident → resolve cycle every 25s
  useEffect(() => {
    if (autoPilot) {
      const runCycle = async () => {
        // Snapshot
        await api.snapshot();
        setHasSnapshot(true);
        recordAction("Auto: Snapshot");

        // Disrupt
        setActiveStage("raw");
        const result = await api.disrupt({ rows_affected: 2 });
        setDisruptionData(result);
        recordAction(`Auto: Disrupted ${result.kind}`);
        await loadStages();
        await loadDiffs();

        // Wait, then rebuild
        await new Promise((r) => setTimeout(r, 8000));
        setActiveStage("silver");
        recordAction("Auto: Rebuilding...");
        await api.rebuild();
        setActiveStage("gold");
        await loadStages();
        await loadDiffs();
        recordAction("Auto: Resolved");
        setTimeout(() => setActiveStage(null), 2000);
      };

      runCycle();
      autoPilotRef.current = setInterval(runCycle, 25000);
      return () => { if (autoPilotRef.current) clearInterval(autoPilotRef.current); };
    } else {
      if (autoPilotRef.current) clearInterval(autoPilotRef.current);
    }
  }, [autoPilot, loadStages, loadDiffs]);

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
        autoPilot={autoPilot}
        onToggleAutoPilot={() => setAutoPilot(!autoPilot)}
        lastAction={lastAction}
        lastActionTime={lastActionTime}
        governanceGauge={<GovernanceGauge totalChanges={totalChanges} isResolving={activeStage === "gold"} />}
      />
      <SourceStrip totalIssues={totalChanges} activeStage={activeStage} />
      <div className="px-4 py-2 flex items-center justify-between text-[10px] uppercase tracking-[0.15em] text-[#555]">
        <span>Ingest</span>
        <span>→</span>
        <span>Conform</span>
        <span>→</span>
        <span>Aggregate</span>
        <span>→</span>
        <span>Publish</span>
      </div>
      <div className="flex-1 relative">
        <FlowParticles activeStage={activeStage} />
        <MedallionGrid stages={stages} diffs={diffs} activeStage={activeStage} />
      </div>
      <Legend />
      <ActivityFeed />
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
