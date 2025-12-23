import type { RepoState } from "./types";

export function makeDemoRepo(): RepoState {
  // A --- B --- C --- D (main)
  //           \
  //            E --- F (feature)
    const commits = {
    A: { id: "A", parents: [], message: "init" },
    B: { id: "B", parents: ["A"], message: "setup" },
    C: { id: "C", parents: ["B"], message: "add core" },
    D: { id: "D", parents: ["C"], message: "ship v1" },
    E: { id: "E", parents: ["C"], message: "feature: start" },
    F: { id: "F", parents: ["E"], message: "feature: finish" },
    };

    const refs = {
    main: { name: "main", target: "D" },
    feature: { name: "feature", target: "F" },
    "origin/main": { name: "origin/main", target: "D" },
    };

    return {
    commits,
    refs,
    head: { kind: "branch", ref: "feature" },
    };
}
