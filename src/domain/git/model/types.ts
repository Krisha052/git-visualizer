export type CommitId = string;

export type Commit = {
    id: CommitId;
  parents: CommitId[];       // usually 1, merge commits can have 2
    message: string;
};

export type RefName = string;

export type Ref = {
  name: RefName;             // e.g. "main", "feature", "origin/main"
    target: CommitId;
};

export type Head =
    | { kind: "branch"; ref: RefName }
    | { kind: "detached"; commit: CommitId };

export type MergeConflict = {
    branch: string;
    ours: CommitId;
    theirs: CommitId;
};

export type RepoState = {
    commits: Record<CommitId, Commit>;
    refs: Record<RefName, Ref>;
    head: Head;
    conflict?: MergeConflict;
};

export type PreviewResult = {
    before: RepoState;
    after: RepoState;
    steps: string[];
};

export type HistoryEntry = {
    state: RepoState;
    command: string;
};

export type CommandAST =
    | { kind: "checkout"; target: string }
    | { kind: "reset"; mode: "--hard"; target: string }
    | { kind: "merge"; branch: string }
    | { kind: "rebase"; base: string }
    | { kind: "resolve"; strategy: "ours" | "theirs" };
