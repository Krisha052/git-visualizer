import type { RepoState } from "../model/types";

export function applyResetHard(state: RepoState, target: string, steps: string[]) {
    if (!state.commits[target]) throw new Error(`reset: unknown commit "${target}"`);

    if (state.head.kind !== "branch") throw new Error(`reset: HEAD is detached (checkout a branch first)`);

    const ref = state.refs[state.head.ref];
    ref.target = target;

    steps.push(`Moved ${ref.name} to ${target} (reset --hard)`);
}
