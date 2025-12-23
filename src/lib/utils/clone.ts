export function deepClone<T>(obj: T): T {
  // fine for our pure-data state graph
    return structuredClone(obj);
}
