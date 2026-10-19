export type SortDirection = 'asc' | 'desc'
export type ProjectSortKey = 'year'

export interface ProjectFilterState {
  readonly search: string
  readonly selectedType: string
  readonly sortDirection: SortDirection
}
