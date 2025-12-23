import type { RepoState } from "./types";

export function makeDemoRepo(): RepoState {
  // A --- B --- C --- D --- G (main)
  //           \
  //            E --- F (feature)
  const commits = {
    A: { id: "A", parents: [], message: "init" },
    B: { id: "B", parents: ["A"], message: "setup" },
    C: { id: "C", parents: ["B"], message: "add core" },

    D: { id: "D", parents: ["C"], message: "main: refactor" },
    G: { id: "G", parents: ["D"], message: "main: hotfix" },

    E: { id: "E", parents: ["C"], message: "feature: start" },
    F: { id: "F", parents: ["E"], message: "feature: finish" },
  };

  const refs = {
    main: { name: "main", target: "G" },
    feature: { name: "feature", target: "F" },
    "origin/main": { name: "origin/main", target: "G" },
  };

  return {
    commits,
    refs,
    head: { kind: "branch", ref: "feature" },
  };
}

