// src/domain/git/model/repoState.ts
import type { Commit, CommitId, Head, RefName, RepoState } from "./types";

export function createRepoState(input: RepoState): RepoState {
  // Light validation for MVP:
    if (!input.refs) throw new Error("RepoState.refs missing");
    if (!input.commits) throw new Error("RepoState.commits missing");
    return input;
}

export function resolveHeadCommit(state: RepoState): CommitId {
    if (state.head.kind === "detached") return state.head.target;

    const ref = state.refs[state.head.ref];
    if (!ref) throw new Error(`HEAD points to missing ref: ${state.head.ref}`);
    return ref.target;
}

export function getCommit(state: RepoState, id: CommitId): Commit {
    const c = state.commits[id];
    if (!c) throw new Error(`Missing commit: ${id}`);
    return c;
}

export function setHeadBranch(state: RepoState, branch: RefName): RepoState {
    if (!state.refs[branch]) throw new Error(`Branch does not exist: ${branch}`);
    return { ...state, head: { kind: "branch", ref: branch } satisfies Head };
}

export function setHeadDetached(state: RepoState, target: CommitId): RepoState {
    if (!state.commits[target]) throw new Error(`Unknown commit: ${target}`);
    return { ...state, head: { kind: "detached", target } satisfies Head };
}

export function moveRef(state: RepoState, refName: RefName, target: CommitId): RepoState {
    if (!state.refs[refName]) throw new Error(`Ref does not exist: ${refName}`);
    if (!state.commits[target]) throw new Error(`Unknown commit: ${target}`);

    return {
    ...state,
    refs: {
        ...state.refs,
        [refName]: { name: refName, target },
    },
    };
}
