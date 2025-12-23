import { create } from "zustand";
import type { RepoState, PreviewResult } from "../../domain/git/model/types";
import { makeDemoRepo } from "../../domain/git/model/demoRepo";
import { previewCommand } from "../../domain/git/engine/preview";
import { deepClone } from "../../lib/utils/clone";

type Store = {
  repo: RepoState;
  lastPreview?: PreviewResult;
  history: RepoState[];

  command: string;
  error?: string;

  setCommand: (s: string) => void;
  runPreview: () => void;
  applyAfter: () => void;
  undo: () => void;
  resetDemo: () => void;
};

export const useSimulatorStore = create<Store>((set, get) => ({
  repo: makeDemoRepo(),
  history: [],
  command: "rebase main",

  setCommand: (s) => set({ command: s }),
  runPreview: () => {
    try {
      const { repo, command } = get();
      const p = previewCommand(command, repo);
      set({ lastPreview: p, error: undefined });
    } catch (e: any) {
      set({ error: e?.message ?? "Error", lastPreview: undefined });
    }
  },
  applyAfter: () => {
    const { lastPreview, repo, history } = get();
    if (!lastPreview) return;
    set({
      history: [...history, deepClone(repo)],
      repo: lastPreview.after,
      lastPreview: undefined,
    });
  },
  undo: () => {
    const { history } = get();
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    set({ repo: prev, history: history.slice(0, -1) });
  },
  resetDemo: () => set({ repo: makeDemoRepo(), history: [], lastPreview: undefined, error: undefined }),
}));
