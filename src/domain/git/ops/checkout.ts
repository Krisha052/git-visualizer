import type { RepoState } from "../model/types";

export function applyCheckout(state: RepoState, target: string, steps: string[]) {
    if (state.refs[target]) {
    state.head = { kind: "branch", ref: target };
    steps.push(`Checked out branch "${target}" (HEAD -> ${target})`);
    return;
    }

    if (state.commits[target]) {
    state.head = { kind: "detached", commit: target };
    steps.push(`Checked out commit "${target}" (detached HEAD)`);
    return;
    }

    throw new Error(`checkout: unknown target "${target}"`);
}
