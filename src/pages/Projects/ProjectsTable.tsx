import { memo } from 'react'
import { type ColumnDef, flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table'
import { ArrowRight, Cpu, Infinity as InfinityIcon, Layers, Server } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { projectDetailPath } from '@/data/routes'
import { cn } from '@/lib/utils'
import type { Project } from '@/types/portfolio'

function getProjectTypeIcon(type?: string) {
  const iconClass = 'size-3.5 shrink-0'
  switch (type) {
    case 'Full-Stack':
      return <Layers className={iconClass} aria-hidden="true" />
    case 'DevOps':
      return <InfinityIcon className={iconClass} aria-hidden="true" />
    case 'Backend':
      return <Server className={iconClass} aria-hidden="true" />
    case 'Systems':
      return <Cpu className={iconClass} aria-hidden="true" />
    default:
      return null
  }
}

function getColumnClasses(columnId: string) {
  switch (columnId) {
    case 'title':
      return 'w-full sm:w-44 lg:w-52 align-middle pl-4 sm:pl-5'
    case 'description':
      return 'hidden sm:table-cell align-middle px-4'
    case 'type':
      return 'hidden sm:table-cell w-40 lg:w-48 shrink-0 align-middle px-4'
    case 'year':
      return 'hidden sm:table-cell w-24 lg:w-28 shrink-0 align-middle px-4'
    case 'actions':
      return 'w-28 sm:w-36 shrink-0 text-right align-middle pr-4 sm:pr-5'
    default:
      return 'align-middle px-4'
  }
}

const projectColumns: readonly ColumnDef<Project>[] = [
  {
    accessorKey: 'title',
    header: 'Project',
    cell: ({ row }) => {
      const project = row.original
      return (
        <div className="flex flex-col gap-1 py-1">
          <span className="text-foreground font-semibold">{project.title}</span>
          {/* Visible on mobile (< sm) only */}
          <p className="text-muted-foreground text-xs sm:hidden">{project.tagline}</p>
          {project.type ? (
            <div className="pt-1 sm:hidden">
              <Badge
                variant="outline"
                className="flex h-auto w-fit items-center gap-1.5 px-3 py-1 text-sm font-medium"
              >
                {getProjectTypeIcon(project.type)}
                <span>{project.type}</span>
              </Badge>
            </div>
          ) : null}
        </div>
      )
    },
  },
  {
    accessorKey: 'tagline',
    id: 'description',
    header: () => <span>Description</span>,
    cell: ({ row }) => {
      return <p className="text-muted-foreground text-sm leading-relaxed">{row.original.tagline}</p>
    },
  },
  {
    accessorKey: 'type',
    header: () => <span>Type</span>,
    cell: ({ row }) => {
      const projectType = row.original.type
      if (!projectType) return null
      return (
        <div className="flex">
          <Badge
            variant="outline"
            className="flex h-auto w-fit items-center gap-1.5 px-3 py-1 text-sm font-medium"
          >
            {getProjectTypeIcon(projectType)}
            <span>{projectType}</span>
          </Badge>
        </div>
      )
    },
  },
  {
    accessorKey: 'year',
    header: () => <span>Year</span>,
    cell: ({ row }) => {
      return <span className="text-muted-foreground text-sm">{row.original.year}</span>
    },
  },
  {
    id: 'actions',
    header: () => <span className="sr-only">Actions</span>,
    cell: ({ row }) => {
      const project = row.original
      return (
        <div className="text-right">
          <Button
            variant="outline"
            size="sm"
            asChild
            className="hover:border-primary hover:bg-primary hover:text-primary-foreground dark:hover:border-primary dark:hover:bg-primary dark:hover:text-primary-foreground transition-colors"
          >
            <Link
              id={`project-details-${project.id}`}
              to={projectDetailPath(project.id)}
              aria-label={`View details for ${project.title}`}
            >
              <span>Details</span>
              <ArrowRight className="ml-1.5 size-3.5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      )
    },
  },
]

const coreRowModel = getCoreRowModel<Project>()

export interface ProjectsTableProps {
  readonly projects: readonly Project[]
}

export const ProjectsTable = memo(function ProjectsTable({ projects }: ProjectsTableProps) {
  const table = useReactTable({
    data: projects as Project[],
    columns: projectColumns as ColumnDef<Project>[],
    getCoreRowModel: coreRowModel,
  })

  if (projects.length === 0) {
    return (
      <section className="border-border flex flex-col items-center justify-center rounded-lg border p-12 text-center">
        <h2 className="text-foreground text-base font-medium">No matching projects</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          Try adjusting your search criteria or clearing filters.
        </p>
      </section>
    )
  }

  return (
    <div className="border-border w-full overflow-hidden rounded-md border">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id} className={cn(getColumnClasses(header.id))}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id} className={cn(getColumnClasses(cell.column.id))}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
})
