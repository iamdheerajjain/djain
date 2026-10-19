import { ProjectsTable } from './ProjectsTable'
import { ProjectsToolbar } from './ProjectsToolbar'
import { useProjectFilters } from './useProjectFilters'

export default function ProjectsPage() {
  const {
    filters,
    availableTypes,
    filteredProjects,
    setSearch,
    setSelectedType,
    setSortDirection,
  } = useProjectFilters()

  return (
    <>
      <meta
        name="description"
        content="Search and filter through software projects, open source tools, and system architecture implementations."
      />
      <article className="flex flex-col gap-6">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-foreground shrink-0 text-3xl font-semibold tracking-tight md:text-5xl">
            Projects
          </h1>

          <ProjectsToolbar
            search={filters.search}
            onSearchChange={setSearch}
            selectedType={filters.selectedType}
            onTypeChange={setSelectedType}
            availableTypes={availableTypes}
            sortDirection={filters.sortDirection}
            onSortDirectionChange={setSortDirection}
          />
        </header>

        <ProjectsTable projects={filteredProjects} />
      </article>
    </>
  )
}
