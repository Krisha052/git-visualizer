import type { Commit, CommitId, RepoState } from "../model/types";
import { shortId } from "../../../lib/utils/id";

function headTip(state: RepoState): CommitId {
  if (state.head.kind === "detached") return state.head.commit;
  return state.refs[state.head.ref].target;
}

function ancestorsLinear(state: RepoState, start: CommitId): CommitId[] {
  // Follow first parent only (MVP)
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
    // nothing to replay
    state.refs[currentBranch].target = baseTip;
    steps.push(`Nothing to replay; moved ${currentBranch} onto ${baseRef}`);
    return;
  }

  // collect commits from currentTip back to fork (exclusive), reverse to replay order
  const chain: CommitId[] = [];
  let cur: CommitId | undefined = currentTip;
  while (cur && cur !== fork) {
    chain.push(cur);
    cur = state.commits[cur].parents[0];
  }
  chain.reverse();

  steps.push(`Fork point: ${fork}`);
  steps.push(`Replaying ${chain.length} commit(s) onto ${baseRef} (${baseTip})`);

  // replay: create new commits with new ids
  let parent: CommitId = baseTip;
  const oldToNew = new Map<CommitId, CommitId>();

  for (const oldId of chain) {
    const oldCommit = state.commits[oldId];
    const newId = shortId("r"); // rebased commit id
    const newCommit: Commit = {
      id: newId,
      parents: [parent],
      message: oldCommit.message + " (rebased)",
    };
    state.commits[newId] = newCommit;
    oldToNew.set(oldId, newId);
    parent = newId;
  }

  state.refs[currentBranch].target = parent;
  steps.push(`Moved ${currentBranch} to ${parent}`);
}
