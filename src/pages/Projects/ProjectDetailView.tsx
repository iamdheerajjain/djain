import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Badge } from '@/components/ui/badge'
import { NoiseTexture } from '@/components/ui/noise-texture'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/data/routes'
import type { Project } from '@/types/portfolio'
import { ArrowLeft, ExternalLink, GitBranch } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getProjectTechIcon } from './ProjectTechIcons'

const previewPlaceholder = '/project-preview.svg'

export interface ProjectDetailViewProps {
  readonly project?: Project
  readonly notFound: boolean
}

export function ProjectDetailView({ project, notFound }: ProjectDetailViewProps) {
  if (notFound || !project) {
    return (
      <article className="flex flex-col items-start gap-4 py-12">
        <header>
          <h1 className="text-foreground text-2xl font-semibold tracking-tight md:text-3xl">
            Project Not Found
          </h1>
        </header>
        <p className="text-muted-foreground text-base">
          The requested project could not be located or may have been retired.
        </p>
        <Button variant="outline" asChild className="mt-4">
          <Link to={ROUTES.PROJECTS}>
            <ArrowLeft className="mr-2 size-4" aria-hidden="true" />
            <span>Return to Projects</span>
          </Link>
        </Button>
      </article>
    )
  }

  return (
    <article className="flex flex-col gap-10 py-2">
      {/* Top action and breadcrumb navigation */}
      <nav
        aria-label="Project detail navigation"
        className="flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            asChild
            className="hover:border-primary hover:bg-primary hover:text-primary-foreground dark:hover:border-primary dark:hover:bg-primary dark:hover:text-primary-foreground transition-colors"
          >
            <Link to={ROUTES.PROJECTS}>
              <ArrowLeft className="mr-1.5 size-4" aria-hidden="true" />
              <span>All Projects</span>
            </Link>
          </Button>

          <Breadcrumb className="hidden sm:flex">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to={ROUTES.HOME}>Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to={ROUTES.PROJECTS}>Projects</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{project.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        <div className="flex items-center gap-2">
          {project.repoUrl ? (
            <Button
              variant="outline"
              size="sm"
              asChild
              className="hover:border-primary hover:bg-primary hover:text-primary-foreground dark:hover:border-primary dark:hover:bg-primary dark:hover:text-primary-foreground transition-colors"
            >
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`View ${project.title} source code on GitHub`}
              >
                <GitBranch className="mr-1.5 size-4" aria-hidden="true" />
                <span>Source Repository</span>
              </a>
            </Button>
          ) : null}
          {project.liveUrl ? (
            <Button variant="default" size="sm" asChild>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Open live application for ${project.title}`}
              >
                <span>Live Application</span>
                <ExternalLink className="ml-1.5 size-4" aria-hidden="true" />
              </a>
            </Button>
          ) : null}
        </div>
      </nav>

      {/* Hero Title, Overview Description & Floating Tech Stack Tags */}
      <header className="flex flex-col gap-4">
        <h1 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
          {project.title}
        </h1>
        <p className="text-foreground w-full text-lg leading-relaxed md:text-xl">
          {project.description}
        </p>
        <ul className="flex list-none flex-wrap gap-2 p-0">
          {project.tech.map((t) => {
            const icon = getProjectTechIcon(t)
            return (
              <li key={t}>
                <Badge
                  variant="outline"
                  className="flex h-auto items-center gap-1.5 px-3 py-1 text-sm font-medium"
                >
                  {icon}
                  <span>{t}</span>
                </Badge>
              </li>
            )
          })}
        </ul>
      </header>

      {/* Visual Showcase Frame */}
      <figure className="border-border overflow-hidden rounded-xl border dark:border-white/12 dark:shadow-none">
        <AspectRatio ratio={16 / 9} className="bg-muted/20 relative">
          <NoiseTexture aria-hidden="true" noiseOpacity={0.05} />
          <img
            src={project.previewImage ?? previewPlaceholder}
            alt={`Interface and visual overview of ${project.title}`}
            className="relative z-10 size-full object-cover object-top"
            loading="lazy"
            width={1200}
            height={675}
          />
        </AspectRatio>
      </figure>

      {/* Main Engineering Case Study: 2x2 Grid */}
      <section
        aria-label="Project Case Study"
        className="content-visibility-auto grid w-full grid-cols-1 items-start gap-x-12 gap-y-10 md:grid-cols-2"
      >
        <div className="flex flex-col gap-2">
          <h2 className="text-foreground text-lg font-semibold tracking-tight">
            Problem Statement
          </h2>
          <p className="text-foreground text-base leading-relaxed">{project.sections.problem}</p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-foreground text-lg font-semibold tracking-tight">Key Features</h2>
          <p className="text-foreground text-base leading-relaxed">
            {project.sections.keyFeatures}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-foreground text-lg font-semibold tracking-tight">
            Technical Architecture
          </h2>
          <p className="text-foreground text-base leading-relaxed">{project.sections.approach}</p>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-foreground text-lg font-semibold tracking-tight">Results</h2>
          <p className="text-foreground text-base leading-relaxed">{project.sections.outcome}</p>
        </div>
      </section>
    </article>
  )
}
