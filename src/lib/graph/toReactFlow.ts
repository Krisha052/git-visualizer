import type { RepoState } from "../../domain/git/model/types";
import type { Edge, Node } from "reactflow";

function headTip(state: RepoState): string {
  if (state.head.kind === "detached") return state.head.commit;
  return state.refs[state.head.ref]?.target;
}

function firstParent(state: RepoState, id: string): string | undefined {
  return state.commits[id]?.parents?.[0];
}

// First-parent chain from a tip: tip -> ... -> root
function firstParentChain(state: RepoState, tip: string): string[] {
  const out: string[] = [];
  let cur: string | undefined = tip;
  while (cur) {
    out.push(cur);
    cur = firstParent(state, cur);
  }
  return out;
}

// Compute a simple depth = distance from root along first-parent chain
function computeDepths(state: RepoState): Record<string, number> {
  // pick an arbitrary root set: commits with no parents
  const roots = Object.values(state.commits).filter(c => c.parents.length === 0).map(c => c.id);
  const depth: Record<string, number> = {};

  // BFS-ish from roots following children is harder; we’ll approximate using first-parent chains from refs
  const tips = Object.values(state.refs).map(r => r.target);
  for (const t of tips) {
    let d = 0;
    for (const id of firstParentChain(state, t).reverse()) {
      depth[id] = Math.max(depth[id] ?? 0, d);
      d++;
    }
  }

  // ensure every commit has some depth
  for (const id of Object.keys(state.commits)) depth[id] ??= 0;
  return depth;
}

export function repoToReactFlow(state: RepoState): { nodes: Node[]; edges: Edge[] } {
  const nodes: Node[] = [];
  const edges: Edge[] = [];

  const tip = headTip(state) ?? state.refs["main"]?.target ?? Object.keys(state.commits)[0];
  const mainline = new Set(tip ? firstParentChain(state, tip) : []);
  const depth = computeDepths(state);

  const headTarget =
    state.head.kind === "detached"
      ? state.head.commit
      : state.refs[state.head.ref]?.target;

  const laneOf = (id: string) => (mainline.has(id) ? 0 : 1);

  // Stable order: by depth descending (latest on top), then id
  const commitIds = Object.keys(state.commits).sort((a, b) => {
    const da = depth[a] ?? 0;
    const db = depth[b] ?? 0;
    if (db !== da) return db - da;
    return a.localeCompare(b);
  });

  for (const id of commitIds) {
    const commit = state.commits[id];

    const labels: string[] = [];
    for (const r of Object.values(state.refs)) {
      if (r.target === id) labels.push(r.name);
    }

    const headHere = headTarget === id;

    const lane = laneOf(id);
    const x = 80 + lane * 260;
    const y = 60 + (depth[id] ?? 0) * 120;

    nodes.push({
      id,
      position: { x, y },
      data: {
        label:
          `${id}: ${commit.message}` +
          (labels.length ? `\n[${labels.join(", ")}]` : "") +
          (headHere ? `\n(HEAD)` : ""),
      },
      type: "default",
    });

    for (const p of commit.parents) {
      edges.push({
        id: `${id}->${p}`,
        source: id,
        target: p,
        animated: false,
      });
    }
  }

  return { nodes, edges };
}
