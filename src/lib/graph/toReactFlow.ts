import type { RepoState } from "../../domain/git/model/types";
import type { Edge, Node } from "reactflow";

export function repoToReactFlow(state: RepoState): { nodes: Node[]; edges: Edge[] } {
    const nodes: Node[] = [];
    const edges: Edge[] = [];

  // Basic layout: y by topo-ish order (just stable ordering for MVP)
    const commitIds = Object.keys(state.commits);

    commitIds.forEach((id, idx) => {
    const commit = state.commits[id];
    const labels: string[] = [];

    // ref labels on commit
    Object.values(state.refs).forEach((r) => {
        if (r.target === id) labels.push(r.name);
    });

    // HEAD label
    const headTarget =
        state.head.kind === "detached"
        ? state.head.commit
        : state.refs[state.head.ref]?.target;

    const headHere = headTarget === id;

    nodes.push({
        id,
      position: { x: 40 + (idx % 4) * 220, y: 40 + Math.floor(idx / 4) * 140 },
        data: {
        label: `${id}: ${commit.message}${labels.length ? `\n[${labels.join(", ")}]` : ""}${
            headHere ? "\n(HEAD)" : ""
        }`,
        },
        type: "default",
    });

    commit.parents.forEach((p) => {
        edges.push({
        id: `${id}->${p}`,
        source: id,
        target: p,
        });
    });
    });

    return { nodes, edges };
}
