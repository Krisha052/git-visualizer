import type { PreviewResult, RepoState } from "../model/types";
import { deepClone } from "../../../lib/utils/clone";
import { parseCommand } from "./parser";
import { applyCommand } from "./apply";

export function previewCommand(input: string, state: RepoState): PreviewResult {
    const ast = parseCommand(input);
    const before = deepClone(state);
    const after = deepClone(state);

    const steps: string[] = [];
    applyCommand(ast, after, steps);

    return { before, after, steps };
}
