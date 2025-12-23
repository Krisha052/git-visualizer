import React from "react";
import ReactFlow, { Background, Controls } from "reactflow";
import "reactflow/dist/style.css";
import type { RepoState } from "../../domain/git/model/types";
import { repoToReactFlow } from "../../lib/graph/toReactFlow";

export function GraphPane({ title, state }: { title: string; state: RepoState }) {
  const { nodes, edges } = repoToReactFlow(state);

  return (
    <div style={{ flex: 1, border: "1px solid #ddd", borderRadius: 12, overflow: "hidden" }}>
      <div style={{ padding: 10, fontWeight: 600, borderBottom: "1px solid #eee" }}>{title}</div>
      <div style={{ height: 520 }}>
        <ReactFlow nodes={nodes} edges={edges} fitView>
          <Background />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}
