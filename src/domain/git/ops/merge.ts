import type { RepoState } from "../model/types";

export function applyMerge(state: RepoState, branch: string, steps: string[]) {
    if (state.head.kind !== "branch") throw new Error(`merge: detached HEAD`);
    if (!state.refs[branch]) throw new Error(`merge: unknown branch "${branch}"`);

  // MVP: we can implement a "fast-forward only" merge quickly:
  // If branch tip is descendant of current tip, move current branch pointer to it.
  // For now: stub to keep demo focused on rebase/reset/checkout.
    steps.push(`(MVP) merge "${branch}" not implemented yet`);
}
