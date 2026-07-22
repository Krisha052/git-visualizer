import type { CommandAST, RepoState } from "../model/types";
import { applyCheckout } from "../ops/checkout";
import { applyResetHard } from "../ops/reset";
import { applyMerge } from "../ops/merge";
import { applyRebaseLinear } from "../ops/rebase";
import { applyResolve } from "../ops/resolve";

export function applyCommand(ast: CommandAST, state: RepoState, steps: string[]) {
    switch (ast.kind) {
    case "checkout":
        return applyCheckout(state, ast.target, steps);
    case "reset":
        return applyResetHard(state, ast.target, steps);
    case "merge":
        return applyMerge(state, ast.branch, steps);
    case "rebase":
        return applyRebaseLinear(state, ast.base, steps);
    case "resolve":
        return applyResolve(state, ast.strategy, steps);
    }
}
