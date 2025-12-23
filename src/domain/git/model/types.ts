// src/domain/git/model/types.ts

export type CommitId = string;

export type Commit = {
    id: CommitId;
    parents: CommitId[]; // 0..2 (merge commit has 2)
    message: string;
    author?: string;
    timestamp?: number; // epoch ms (optional)
};

export type RefName = string; // e.g. "main", "feature", "origin/main"

export type Ref = {
    name: RefName;
    target: CommitId;
};

export type Head =
  | { kind: "branch"; ref: RefName } // HEAD -> refs/heads/<ref>
  | { kind: "detached"; target: CommitId }; // HEAD directly points to commit

export type RepoState = {
    commits: Record<CommitId, Commit>;
    refs: Record<RefName, Ref>;
    head: Head;
};

export type Preview = {
    before: RepoState;
    after: RepoState;
    explanation: string[];
    warnings?: string[];
};
