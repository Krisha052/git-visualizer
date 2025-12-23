export function shortId(prefix = "c"): string {
    return `${prefix}_${Math.random().toString(16).slice(2, 8)}`;
}
