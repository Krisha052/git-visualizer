import React, { useEffect } from "react";
import { useSimulatorStore } from "../state/useSimulatorStore";
import { CommandBar } from "../components/CommandBar";
import { GraphPane } from "../components/GraphPane";
import { PreviewPanel } from "../components/PreviewPanel";
import { ReflogPanel } from "../components/ReflogPanel";

export function SimulatorPage() {
  const {
    repo,
    command,
    setCommand,
    runPreview,
    applyAfter,
    undo,
    jumpTo,
    resolveConflict,
    resetDemo,
    lastPreview,
    history,
    error,
  } = useSimulatorStore();

  useEffect(() => {
    runPreview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{ padding: 18, maxWidth: 1200, margin: "0 auto" }}>
      <h2 style={{ marginTop: 0 }}>Git Visualizer — State Simulator</h2>

      <CommandBar
        value={command}
        onChange={setCommand}
        onPreview={runPreview}
        onApply={applyAfter}
        onUndo={undo}
        onReset={resetDemo}
      />

      {error && <div style={{ color: "crimson", marginBottom: 8 }}>{error}</div>}

      <div style={{ display: "flex", gap: 12 }}>
        <GraphPane title="Before" state={lastPreview?.before ?? repo} />
        <GraphPane title="After" state={lastPreview?.after ?? repo} />
      </div>

      <PreviewPanel preview={lastPreview} onResolve={resolveConflict} />

      <ReflogPanel entries={history} onJump={jumpTo} />
    </div>
  );
}
