// src/domain/git/fixtures/demoRepo.ts
import type { RepoState } from "../model/types";
import { createRepoState } from "../model/repoState";

export function makeDemoRepo(): RepoState {
  // A simple history:
  // A - B - C - D - E (main)
  //           \
  //            F - G (feature)
  //
  // origin/main points at E (same as main)
  // origin/feature points at G (same as feature)
    const state: RepoState = {
    commits: {
        A: { id: "A", parents: [], message: "Initial commit" },
        B: { id: "B", parents: ["A"], message: "Add README" },
        C: { id: "C", parents: ["B"], message: "Scaffold app" },
        D: { id: "D", parents: ["C"], message: "Add graph view" },
        E: { id: "E", parents: ["D"], message: "Polish UI" },

        F: { id: "F", parents: ["C"], message: "Start feature branch" },
        G: { id: "G", parents: ["F"], message: "Implement preview engine" },
    },
    refs: {
        main: { name: "main", target: "E" },
        feature: { name: "feature", target: "G" },
        "origin/main": { name: "origin/main", target: "E" },
        "origin/feature": { name: "origin/feature", target: "G" },
    },
    head: { kind: "branch", ref: "main" },
    };

    return createRepoState(state);
}
