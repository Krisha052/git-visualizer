import React from "react";

export function CommandBar(props: {
  value: string;
  onChange: (s: string) => void;
  onPreview: () => void;
  onApply: () => void;
  onUndo: () => void;
  onReset: () => void;
}) {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 12 }}>
      <input
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        placeholder='e.g. "rebase main"'
        style={{ flex: 1, padding: "10px 12px", borderRadius: 10, border: "1px solid #ddd" }}
      />
      <button onClick={props.onPreview}>Preview</button>
      <button onClick={props.onApply}>Apply</button>
      <button onClick={props.onUndo}>Undo</button>
      <button onClick={props.onReset}>Reset</button>
    </div>
  );
}
