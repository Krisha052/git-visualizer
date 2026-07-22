import type { HistoryEntry } from "../../domain/git/model/types";

export function ReflogPanel({
  entries,
  onJump,
}: {
  entries: HistoryEntry[];
  onJump: (index: number) => void;
}) {
  if (entries.length === 0) return null;

  return (
    <div style={{ marginTop: 12, padding: 12, border: "1px solid #eee", borderRadius: 12 }}>
      <div style={{ fontWeight: 600, marginBottom: 6 }}>Reflog</div>
      <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none" }}>
        {entries
          .map((entry, i) => ({ entry, i }))
          .reverse()
          .map(({ entry, i }) => (
            <li
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "4px 0",
              }}
            >
              <span>
                HEAD@{"{"}
                {entries.length - 1 - i}
                {"}"}: {entry.command}
              </span>
              <button onClick={() => onJump(i)}>Reset to here</button>
            </li>
          ))}
      </ul>
      <div style={{ fontSize: 12, color: "#888", marginTop: 6 }}>
        Resetting to an earlier checkpoint discards later ones, like <code>git reset --hard HEAD@{"{n}"}</code>.
      </div>
    </div>
  );
}
