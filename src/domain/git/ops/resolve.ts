import type { Commit, RepoState } from "../model/types";
import { shortId } from "../../../lib/utils/id";

function headBranchName(state: RepoState): string {
  if (state.head.kind !== "branch") throw new Error("resolve: detached HEAD");
  return state.head.ref;
}

export function applyResolve(state: RepoState, strategy: "ours" | "theirs", steps: string[]) {
  const conflict = state.conflict;
  if (!conflict) throw new Error("resolve: no merge conflict is pending");

  const currentBranch = headBranchName(state);
  const parents = strategy === "ours"
    ? [conflict.ours, conflict.theirs]
    : [conflict.theirs, conflict.ours];

  const id = shortId("m");
  const commit: Commit = {
    id,
    parents,
    message: `Merge ${conflict.branch} (${strategy})`,
  };

  state.commits[id] = commit;
  state.refs[currentBranch].target = id;
  state.conflict = undefined;

  steps.push(`Resolved conflict with "${strategy}": created merge commit ${id}`);
}
