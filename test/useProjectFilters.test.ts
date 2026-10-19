import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Project } from '@/types/portfolio'
import { useProjectFilters } from '@/pages/Projects/useProjectFilters'

const mockProjects: readonly Project[] = [
  {
    id: 'p1',
    title: 'Alpha Service',
    type: 'Full-Stack',
    tagline: 'Service tagline',
    description: 'Alpha telemetry dashboard',
    tech: ['React', 'TypeScript'],
    year: 2024,
    sections: {
      problem: 'P1',
      approach: 'A1',
      outcome: 'O1',
    },
  },
  {
    id: 'p2',
    title: 'Beta CLI',
    type: 'DevOps',
    tagline: 'CLI tagline',
    description: 'Token compiler utility',
    tech: ['Node.js', 'TypeScript'],
    year: 2025,
    sections: {
      problem: 'P2',
      approach: 'A2',
      outcome: 'O2',
    },
  },
]

describe('useProjectFilters', () => {
  it('initializes with all projects sorted by year desc', () => {
    const { result } = renderHook(() => useProjectFilters(mockProjects))
    expect(result.current.filteredProjects).toHaveLength(2)
    expect(result.current.filteredProjects[0]?.id).toBe('p2') // 2025 comes first
  })

  it('exposes availableTypes with all and sorted project types', () => {
    const { result } = renderHook(() => useProjectFilters(mockProjects))
    expect(result.current.availableTypes).toEqual(['all', 'DevOps', 'Full-Stack'])
  })

  it('filters by search query', () => {
    const { result } = renderHook(() => useProjectFilters(mockProjects))
    act(() => {
      result.current.setSearch('Alpha')
    })
    expect(result.current.filteredProjects).toHaveLength(1)
    expect(result.current.filteredProjects[0]?.id).toBe('p1')
  })

  it('filters by type', () => {
    const { result } = renderHook(() => useProjectFilters(mockProjects))
    act(() => {
      result.current.setSelectedType('DevOps')
    })
    expect(result.current.filteredProjects).toHaveLength(1)
    expect(result.current.filteredProjects[0]?.id).toBe('p2')
  })

  it('sorts by year ascending and descending', () => {
    const { result } = renderHook(() => useProjectFilters(mockProjects))
    act(() => {
      result.current.setSortDirection('asc')
    })
    expect(result.current.filteredProjects[0]?.year).toBe(2024)
    expect(result.current.filteredProjects[1]?.year).toBe(2025)

    act(() => {
      result.current.setSortDirection('desc')
    })
    expect(result.current.filteredProjects[0]?.year).toBe(2025)
    expect(result.current.filteredProjects[1]?.year).toBe(2024)
  })
})
