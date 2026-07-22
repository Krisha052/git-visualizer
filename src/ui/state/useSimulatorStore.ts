import { create } from "zustand";
import type { HistoryEntry, RepoState, PreviewResult } from "../../domain/git/model/types";
import { makeDemoRepo } from "../../domain/git/model/demoRepo";
import { previewCommand } from "../../domain/git/engine/preview";
import { deepClone } from "../../lib/utils/clone";

type Store = {
  repo: RepoState;
  lastPreview?: PreviewResult;
  history: HistoryEntry[];

  command: string;
  error?: string;

  setCommand: (s: string) => void;
  runPreview: () => void;
  applyAfter: () => void;
  undo: () => void;
  jumpTo: (index: number) => void;
  resolveConflict: (strategy: "ours" | "theirs") => void;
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
    const { lastPreview, repo, history, command } = get();
    if (!lastPreview) return;
    set({
      history: [...history, { state: deepClone(repo), command }],
      repo: lastPreview.after,
      lastPreview: undefined,
    });
  },
  undo: () => {
    const { history } = get();
    if (history.length === 0) return;
    get().jumpTo(history.length - 1);
  },
  jumpTo: (index: number) => {
    const { history } = get();
    const entry = history[index];
    if (!entry) return;
    set({ repo: entry.state, history: history.slice(0, index), lastPreview: undefined });
  },
  resolveConflict: (strategy) => {
    const { lastPreview } = get();
    if (!lastPreview?.after.conflict) return;
    const cmd = `resolve --${strategy}`;
    const p = previewCommand(cmd, lastPreview.after);
    set({ lastPreview: p, command: cmd, error: undefined });
  },
  resetDemo: () => set({ repo: makeDemoRepo(), history: [], lastPreview: undefined, error: undefined }),
}));
