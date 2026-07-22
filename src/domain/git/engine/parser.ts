import type { CommandAST } from "../model/types";

export function parseCommand(input: string): CommandAST {
    const s = input.trim();
    const parts = s.split(/\s+/);

    if (parts[0] === "checkout" && parts[1]) return { kind: "checkout", target: parts[1] };

    if (parts[0] === "reset" && parts[1] === "--hard" && parts[2])
    return { kind: "reset", mode: "--hard", target: parts[2] };

    if (parts[0] === "merge" && parts[1]) return { kind: "merge", branch: parts[1] };

    if (parts[0] === "rebase" && parts[1]) return { kind: "rebase", base: parts[1] };

    if (parts[0] === "resolve" && (parts[1] === "--ours" || parts[1] === "--theirs"))
    return { kind: "resolve", strategy: parts[1] === "--ours" ? "ours" : "theirs" };

    throw new Error(`Unsupported command: "${input}"`);
}
