/** Returns a unique string, handy for test data that must not collide between runs. */
export function uniqueId(prefix = 'qa'): string {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10_000)}`;
}

/** True when the array is sorted ascending (or descending when `desc` is set). */
export function isSorted<T>(arr: T[], desc = false): boolean {
  return arr.every((v, i) => i === 0 || (desc ? arr[i - 1] >= v : arr[i - 1] <= v));
}
