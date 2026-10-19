import { describe, expect, it } from 'vitest'
import { groupBy, sortByYear, uniqueStrings } from '@/lib/array'

describe('array utils', () => {
  it('groups items by specified key', () => {
    const items = [
      { id: '1', category: 'A' },
      { id: '2', category: 'B' },
      { id: '3', category: 'A' },
    ]
    const grouped = groupBy(items, (i) => i.category)
    expect(grouped.A).toHaveLength(2)
    expect(grouped.B).toHaveLength(1)
  })

  it('deduplicates string arrays', () => {
    const input = ['react', 'vite', 'react', 'tailwind']
    expect(uniqueStrings(input)).toEqual(['react', 'vite', 'tailwind'])
  })

  it('sorts objects by year ascending and descending', () => {
    const items = [{ year: 2021 }, { year: 2025 }, { year: 2023 }]
    const desc = sortByYear(items, 'desc')
    expect(desc.map((i) => i.year)).toEqual([2025, 2023, 2021])

    const asc = sortByYear(items, 'asc')
    expect(asc.map((i) => i.year)).toEqual([2021, 2023, 2025])
  })
})
