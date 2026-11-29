import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { NoiseTexture } from '@/components/ui/noise-texture'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { projectDetailPath } from '@/data/routes'
import type { Project } from '@/types/portfolio'
import { ArrowRight, Cpu, Infinity as InfinityIcon, Layers, Server } from 'lucide-react'
import { memo } from 'react'
import { Link } from 'react-router-dom'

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

export interface ProjectsTableProps {
  readonly projects: readonly Project[]
}

export const ProjectsTable = memo(function ProjectsTable({ projects }: ProjectsTableProps) {
  if (projects.length === 0) {
    return (
      <section className="border-border relative flex flex-col items-center justify-center overflow-hidden rounded-lg border p-12 text-center">
        <NoiseTexture aria-hidden="true" noiseOpacity={0.05} />
        <h2 className="text-foreground relative z-10 text-base font-medium">
          No matching projects
        </h2>
        <p className="text-muted-foreground relative z-10 mt-1 text-sm">
          Try adjusting your search criteria or clearing filters.
        </p>
      </section>
    )
  }

  return (
    <div className="border-border w-full overflow-hidden rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-full pl-4 align-middle sm:w-44 sm:pl-5 lg:w-52">
              Project
            </TableHead>
            <TableHead className="hidden px-4 align-middle sm:table-cell">Description</TableHead>
            <TableHead className="hidden w-40 shrink-0 px-4 align-middle sm:table-cell lg:w-48">
              Type
            </TableHead>
            <TableHead className="hidden w-24 shrink-0 px-4 align-middle sm:table-cell lg:w-28">
              Year
            </TableHead>
            <TableHead className="w-28 shrink-0 pr-4 text-right align-middle sm:w-36 sm:pr-5">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.map((project) => (
            <TableRow key={project.id}>
              {/* Project Title + mobile metadata */}
              <TableCell className="w-full pl-4 align-middle sm:w-44 sm:pl-5 lg:w-52">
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
              </TableCell>

              {/* Tagline / Description (Desktop) */}
              <TableCell className="hidden px-4 align-middle sm:table-cell">
                <p className="text-muted-foreground text-sm leading-relaxed">{project.tagline}</p>
              </TableCell>

              {/* Type Badge (Desktop) */}
              <TableCell className="hidden w-40 shrink-0 px-4 align-middle sm:table-cell lg:w-48">
                {project.type ? (
                  <div className="flex">
                    <Badge
                      variant="outline"
                      className="flex h-auto w-fit items-center gap-1.5 px-3 py-1 text-sm font-medium"
                    >
                      {getProjectTypeIcon(project.type)}
                      <span>{project.type}</span>
                    </Badge>
                  </div>
                ) : null}
              </TableCell>

              {/* Year (Desktop) */}
              <TableCell className="hidden w-24 shrink-0 px-4 align-middle sm:table-cell lg:w-28">
                <span className="text-muted-foreground text-sm">{project.year}</span>
              </TableCell>

              {/* Actions */}
              <TableCell className="w-28 shrink-0 pr-4 text-right align-middle sm:w-36 sm:pr-5">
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
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
})
