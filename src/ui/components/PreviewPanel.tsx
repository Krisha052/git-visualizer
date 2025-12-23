import React from "react";
import type { PreviewResult } from "../../domain/git/model/types";

export function PreviewPanel({ preview }: { preview?: PreviewResult }) {
  if (!preview) return null;
  return (
    <div style={{ marginTop: 12, padding: 12, border: "1px solid #eee", borderRadius: 12 }}>
      <div style={{ fontWeight: 600, marginBottom: 6 }}>Preview steps</div>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
        {preview.steps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}
