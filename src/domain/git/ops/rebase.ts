import type { Commit, CommitId, RepoState } from "../model/types";
import { shortId } from "../../../lib/utils/id";

function ancestorsLinear(state: RepoState, start: CommitId): CommitId[] {
  const out: CommitId[] = [];
  let cur: CommitId | undefined = start;

  while (cur) {
    out.push(cur);
    const c = state.commits[cur];
    cur = c?.parents?.[0];
  }
  return out;
}

function findForkPoint(state: RepoState, a: CommitId, b: CommitId): CommitId | null {
  const aAnc = new Set(ancestorsLinear(state, a));
  for (const x of ancestorsLinear(state, b)) {
    if (aAnc.has(x)) return x;
  }
  return null;
}

export function applyRebaseLinear(state: RepoState, baseRef: string, steps: string[]) {
  if (state.head.kind !== "branch") throw new Error("rebase: detached HEAD");
  if (!state.refs[baseRef]) throw new Error(`rebase: unknown base "${baseRef}"`);

  const currentBranch = state.head.ref;
  const currentTip = state.refs[currentBranch].target;
  const baseTip = state.refs[baseRef].target;

  const fork = findForkPoint(state, currentTip, baseTip);
  if (!fork) throw new Error("rebase: no common ancestor found (MVP limitation)");

  if (fork === currentTip) {
    // current branch is behind base: nothing to replay, just move pointer
    state.refs[currentBranch].target = baseTip;
    steps.push(`Current branch was behind ${baseRef}; moved ${currentBranch} to ${baseTip}`);
    return;
  }

  const chain: CommitId[] = [];
  let cur: CommitId | undefined = currentTip;

  while (cur && cur !== fork) {
    chain.push(cur);
    const commit = state.commits[cur];
    if (!commit) throw new Error(`rebase: missing commit "${cur}"`);
    cur = commit.parents[0];
  }

  chain.reverse();

  steps.push(`Fork point: ${fork}`);
  steps.push(`Replaying ${chain.length} commit(s) onto ${baseRef} (${baseTip})`);

  let parent: CommitId = baseTip;

  for (const oldId of chain) {
    const oldCommit = state.commits[oldId];
    if (!oldCommit) throw new Error(`rebase: missing commit "${oldId}"`);

    const newId = shortId("r");
    const newCommit: Commit = {
      id: newId,
      parents: [parent],
      message: oldCommit.message + " (rebased)",
    };

    state.commits[newId] = newCommit;
    parent = newId;
  }

  state.refs[currentBranch].target = parent;
  steps.push(`Moved ${currentBranch} to ${parent}`);
}
