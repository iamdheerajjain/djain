import { useState, useMemo, useCallback, useDeferredValue } from 'react'
import { projects } from '@/data/projects'
import type { Project } from '@/types/portfolio'
import type { ProjectFilterState, SortDirection } from './projects.types'
import { filterProjects } from './filterProjects'

export function useProjectFilters(initialProjects: readonly Project[] = projects) {
  const [filters, setFilters] = useState<ProjectFilterState>({
    search: '',
    selectedType: 'all',
    sortDirection: 'desc',
  })

  const deferredSearch = useDeferredValue(filters.search)

  const availableTypes = useMemo(() => {
    const set = new Set<string>()
    for (const project of initialProjects) {
      if (project.type) {
        set.add(project.type)
      }
    }
    return ['all', ...Array.from(set).sort()]
  }, [initialProjects])

  const effectiveFilters = useMemo<ProjectFilterState>(
    () => ({
      search: deferredSearch,
      selectedType: filters.selectedType,
      sortDirection: filters.sortDirection,
    }),
    [filters.selectedType, filters.sortDirection, deferredSearch],
  )

  const filteredProjects = useMemo(() => {
    return filterProjects(initialProjects, effectiveFilters)
  }, [initialProjects, effectiveFilters])

  const setSearch = useCallback((search: string) => {
    setFilters((prev) => (prev.search === search ? prev : { ...prev, search }))
  }, [])

  const setSelectedType = useCallback((selectedType: string) => {
    setFilters((prev) => (prev.selectedType === selectedType ? prev : { ...prev, selectedType }))
  }, [])

  const setSortDirection = useCallback((sortDirection: SortDirection) => {
    setFilters((prev) => (prev.sortDirection === sortDirection ? prev : { ...prev, sortDirection }))
  }, [])

  const resetFilters = useCallback(() => {
    setFilters({
      search: '',
      selectedType: 'all',
      sortDirection: 'desc',
    })
  }, [])

  return {
    filters,
    availableTypes,
    filteredProjects,
    setSearch,
    setSelectedType,
    setSortDirection,
    resetFilters,
  }
}
