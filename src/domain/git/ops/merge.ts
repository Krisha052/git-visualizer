import type { CommitId, RepoState } from "../model/types";

function headBranchName(state: RepoState): string {
  if (state.head.kind !== "branch") throw new Error("merge: detached HEAD");
  return state.head.ref;
}

function firstParent(state: RepoState, id: CommitId): CommitId | undefined {
  return state.commits[id]?.parents?.[0];
}

// Returns true if `ancestor` is on the first-parent chain of `descendant` (including equality).
function isAncestorFirstParent(state: RepoState, ancestor: CommitId, descendant: CommitId): boolean {
  let cur: CommitId | undefined = descendant;
  while (cur) {
    if (cur === ancestor) return true;
    cur = firstParent(state, cur);
  }
  return false;
}

export function applyMerge(state: RepoState, branch: string, steps: string[]) {
  const currentBranch = headBranchName(state);

  const currentTip = state.refs[currentBranch]?.target;
  const otherTip = state.refs[branch]?.target;

  if (!otherTip) throw new Error(`merge: unknown branch "${branch}"`);
  if (!currentTip) throw new Error(`merge: current branch "${currentBranch}" missing`);

  if (otherTip === currentTip) {
    steps.push(`Already up to date (both at ${currentTip})`);
    return;
  }

  // Fast-forward possible if currentTip is ancestor of otherTip
  if (isAncestorFirstParent(state, currentTip, otherTip)) {
    state.refs[currentBranch].target = otherTip;
    steps.push(`Fast-forward: moved ${currentBranch} from ${currentTip} to ${otherTip}`);
    return;
  }

  throw new Error(`merge: non fast-forward (MVP supports fast-forward only)`);
}

