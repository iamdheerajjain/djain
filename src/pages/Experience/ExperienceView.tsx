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
import { experience } from '@/data/experience'
import { cn } from '@/lib/utils'
import { getSkillIcon } from '@/pages/About/SkillIcons'
import type { Experience } from '@/types/portfolio'
import { ArrowRight, Award } from 'lucide-react'
import { memo, useCallback, useState } from 'react'

const INITIAL_EXPANDED_IDS: ReadonlySet<string> = new Set(experience.map((item) => item.id))

interface ExperienceRowProps {
  readonly item: Experience
  readonly isExpanded: boolean
  readonly onToggle: (id: string) => void
}

const ExperienceRow = memo(function ExperienceRow({
  item,
  isExpanded,
  onToggle,
}: ExperienceRowProps) {
  const detailsId = `experience-details-${item.id}`
  const handleToggle = useCallback(() => {
    onToggle(item.id)
  }, [item.id, onToggle])

  return (
    <>
      {/* Summary Row */}
      <TableRow>
        <TableCell className="pl-4 align-middle sm:pl-5">
          <div className="flex flex-col gap-1 py-1">
            <span className="text-foreground font-semibold">{item.role}</span>
            {/* Mobile metadata (< sm): organization & period */}
            <div className="text-muted-foreground flex flex-col gap-0.5 pt-0.5 text-xs sm:hidden">
              <span>
                {item.company}
                {item.client ? ` · Client: ${item.client}` : ''}
              </span>
              <span>{item.period}</span>
            </div>
          </div>
        </TableCell>

        <TableCell className="hidden px-4 align-middle text-sm sm:table-cell">
          <div className="flex flex-col gap-0.5 py-1">
            <span className="text-foreground text-sm font-medium">{item.company}</span>
            {item.client ? (
              <span className="text-muted-foreground text-xs font-normal">
                Client: {item.client}
              </span>
            ) : null}
          </div>
        </TableCell>

        <TableCell className="text-muted-foreground hidden px-4 align-middle text-sm whitespace-nowrap md:table-cell">
          {item.period}
        </TableCell>

        <TableCell className="text-muted-foreground hidden px-4 align-middle text-sm whitespace-nowrap lg:table-cell">
          {item.location}
        </TableCell>

        <TableCell className="w-28 shrink-0 pr-4 text-right align-middle sm:w-36 sm:pr-5">
          <div className="text-right">
            <Button
              variant="outline"
              size="sm"
              onClick={handleToggle}
              aria-expanded={isExpanded}
              aria-controls={detailsId}
              className="experience-details-btn hover:border-primary hover:bg-primary hover:text-primary-foreground dark:hover:border-primary dark:hover:bg-primary dark:hover:text-primary-foreground transition-colors"
            >
              <span>Details</span>
              <ArrowRight
                className={cn(
                  'ml-1.5 size-3.5 transition-transform duration-200',
                  isExpanded && 'rotate-90',
                )}
                aria-hidden="true"
              />
            </Button>
          </div>
        </TableCell>
      </TableRow>

      {/* Expanded Detail View */}
      {isExpanded ? (
        <TableRow className="bg-muted/20 hover:bg-muted/20">
          <TableCell colSpan={5} className="p-4 whitespace-normal sm:p-6" id={detailsId}>
            <div className="flex flex-col gap-6">
              {/* Key Contributions (Moved Above, Full Width Wrapping) */}
              <div className="flex flex-col gap-2">
                <h2 className="text-foreground text-sm font-semibold tracking-wide">
                  Key Contributions
                </h2>
                <ul className="text-foreground flex w-full list-disc flex-col gap-2 pl-4 text-sm leading-relaxed font-normal">
                  {item.highlights.map((highlight, index) => (
                    <li key={index} className="text-foreground">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 2-Column Grid: 1st half Tech Stack, 2nd half Accolade Card */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-start">
                {/* 1st half: Tech Stack */}
                <div className="flex min-w-0 flex-col gap-2.5">
                  <h2 className="text-foreground text-sm font-semibold tracking-wide">
                    Tech Stack
                  </h2>
                  <ul className="flex list-none flex-wrap gap-2 p-0">
                    {item.skills.map((skill) => (
                      <li key={skill}>
                        <Badge
                          variant="outline"
                          className="flex h-auto items-center gap-1.5 px-3 py-1 text-sm font-medium"
                        >
                          {getSkillIcon(skill)}
                          <span>{skill}</span>
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 2nd half: Accolade Card */}
                {item.recognition ? (
                  <div className="border-border relative flex min-w-0 items-start gap-3 overflow-hidden rounded-lg border p-4 dark:border-white/12 dark:shadow-none">
                    <NoiseTexture aria-hidden="true" noiseOpacity={0.05} />
                    <Award
                      className="text-foreground relative z-10 mt-0.5 size-4 shrink-0"
                      aria-hidden="true"
                    />
                    <div className="relative z-10 flex flex-col gap-0.5">
                      <span className="text-foreground text-sm font-semibold">Accolade Award</span>
                      <p className="text-muted-foreground text-xs leading-relaxed font-normal">
                        {item.recognition}
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </TableCell>
        </TableRow>
      ) : null}
    </>
  )
})

export const ExperienceView = memo(function ExperienceView() {
  const [expandedIds, setExpandedIds] = useState<ReadonlySet<string>>(INITIAL_EXPANDED_IDS)

  const toggleRow = useCallback((id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }, [])

  return (
    <article className="flex w-full flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-foreground text-3xl font-semibold tracking-tight md:text-5xl">
          Experience
        </h1>
      </header>

      <div className="border-border w-full overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-full pl-4 align-middle sm:w-48 sm:pl-5 lg:w-56">
                Role
              </TableHead>
              <TableHead className="hidden px-4 align-middle sm:table-cell">Organization</TableHead>
              <TableHead className="hidden px-4 align-middle md:table-cell">Period</TableHead>
              <TableHead className="hidden px-4 align-middle lg:table-cell">Location</TableHead>
              <TableHead className="w-28 shrink-0 pr-4 text-right align-middle sm:w-36 sm:pr-5">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {experience.map((item) => (
              <ExperienceRow
                key={item.id}
                item={item}
                isExpanded={expandedIds.has(item.id)}
                onToggle={toggleRow}
              />
            ))}
          </TableBody>
        </Table>
      </div>
    </article>
  )
})
