export function groupBy<T, K extends string | number>(
  items: readonly T[],
  getKey: (item: T) => K,
): Record<K, T[]> {
  const result = {} as Record<K, T[]>
  for (const item of items) {
    const key = getKey(item)
    if (!result[key]) {
      result[key] = []
    }
    result[key].push(item)
  }
  return result
}

export function uniqueStrings(items: readonly string[]): string[] {
  return Array.from(new Set(items))
}

export function sortByYear<T extends { readonly year: number }>(
  items: readonly T[],
  order: 'asc' | 'desc' = 'desc',
): T[] {
  return [...items].sort((a, b) => (order === 'asc' ? a.year - b.year : b.year - a.year))
}
