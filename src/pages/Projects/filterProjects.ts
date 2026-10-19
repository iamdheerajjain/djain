import type { Project } from '@/types/portfolio'
import type { ProjectFilterState } from './projects.types'

export function filterProjects(
  allProjects: readonly Project[],
  filters: ProjectFilterState,
): Project[] {
  const query = filters.search.trim().toLowerCase()
  const typeFilter = filters.selectedType
  const hasQuery = query.length > 0
  const isTypeFiltered = Boolean(typeFilter && typeFilter !== 'all')

  const filtered = allProjects.filter((project) => {
    if (isTypeFiltered && project.type !== typeFilter) {
      return false
    }

    if (!hasQuery) {
      return true
    }

    return (
      project.title.toLowerCase().includes(query) ||
      project.tagline.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.tech.some((t) => t.toLowerCase().includes(query)) ||
      Boolean(project.type?.toLowerCase().includes(query))
    )
  })

  filtered.sort((a, b) => {
    return filters.sortDirection === 'asc' ? a.year - b.year : b.year - a.year
  })

  return filtered
}
