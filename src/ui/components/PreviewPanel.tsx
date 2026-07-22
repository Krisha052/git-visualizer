import React from "react";
import type { PreviewResult } from "../../domain/git/model/types";

export function PreviewPanel({
  preview,
  onResolve,
}: {
  preview?: PreviewResult;
  onResolve?: (strategy: "ours" | "theirs") => void;
}) {
  if (!preview) return null;
  const conflict = preview.after.conflict;
  return (
    <div style={{ marginTop: 12, padding: 12, border: "1px solid #eee", borderRadius: 12 }}>
      <div style={{ fontWeight: 600, marginBottom: 6 }}>Preview steps</div>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
        {preview.steps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
      {conflict && (
        <div
          style={{
            marginTop: 10,
            padding: 10,
            background: "#fff4e5",
            border: "1px solid #f0c36d",
            borderRadius: 8,
          }}
        >
          <div style={{ marginBottom: 6 }}>
            Merge conflict between <strong>{conflict.branch}</strong> and the current branch.
          </div>
          <button onClick={() => onResolve?.("ours")}>Take ours</button>{" "}
          <button onClick={() => onResolve?.("theirs")}>Take theirs</button>
        </div>
      )}
    </div>
  );
}
