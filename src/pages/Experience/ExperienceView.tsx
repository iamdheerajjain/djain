import type { ComponentType, ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { experience } from '@/data/experience'
import { Award, Calendar, CheckCircle2, CheckSquare, MapPin, Server, Workflow } from 'lucide-react'
import { SiJest, SiJira, SiReact, SiTestinglibrary, SiTypescript } from 'react-icons/si'

type IconComponent = ComponentType<{
  className?: string
  'aria-hidden'?: boolean | 'true' | 'false'
}>

const EXPERIENCE_TECH_ICON_MAP: Readonly<Record<string, IconComponent>> = {
  'React.js': SiReact,
  TypeScript: SiTypescript,
  Jest: SiJest,
  'Agile Sprints': Workflow,
  'React Testing Library': SiTestinglibrary,
  'REST APIs': Server,
  'UAT & SIT': CheckCircle2,
  SPIRA: CheckSquare,
  JIRA: SiJira,
}

function getExperienceTechIcon(name: string): ReactNode {
  const Icon = EXPERIENCE_TECH_ICON_MAP[name]
  if (!Icon) {
    return null
  }
  return <Icon className="size-3.5 shrink-0" aria-hidden="true" />
}

const ACCOLADE_PREFIX_REGEX = /^Accolade Award\s*(for\s*)?/i

function formatRecognition(recognition: string): string {
  return recognition.replace(ACCOLADE_PREFIX_REGEX, 'For ')
}

export function ExperienceView() {
  return (
    <div className="flex flex-col gap-12">
      {experience.map((item) => (
        <article
          key={item.id}
          className="content-visibility-auto grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8 lg:gap-12"
        >
          {/* Left Column (Sticky Rail): Role, Company, Period, Location, Award & Tech Stack */}
          <header className="flex flex-col items-start gap-4 md:sticky md:top-24 md:col-span-5 md:self-start lg:col-span-4">
            <div className="flex flex-col gap-1.5">
              <h1 className="text-foreground text-3xl font-semibold tracking-tight md:text-5xl">
                Experience
              </h1>
            </div>

            <Separator className="w-full" />

            <div className="flex flex-col gap-1">
              <h2 className="text-foreground text-xl font-semibold tracking-tight md:text-2xl">
                {item.role}
              </h2>
              <div className="text-muted-foreground flex flex-col gap-0.5 text-sm font-normal">
                <span className="text-foreground font-medium">{item.company}</span>
                {item.client ? (
                  <span className="text-muted-foreground text-xs font-normal">
                    Client: <span className="text-foreground font-medium">{item.client}</span>
                  </span>
                ) : null}
              </div>
            </div>

            <div className="text-muted-foreground flex flex-col gap-1.5 text-xs font-normal">
              <div className="flex items-center gap-1.5">
                <Calendar className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{item.period}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{item.location}</span>
              </div>
            </div>

            <Separator className="w-full" />

            {item.recognition ? (
              <div className="border-border bg-card flex w-full flex-col gap-1.5 rounded-lg border p-3">
                <div className="flex items-center gap-2">
                  <Award className="text-foreground size-4 shrink-0" aria-hidden="true" />
                  <span className="text-foreground text-sm font-semibold">Accolade Award</span>
                </div>
                <p className="text-muted-foreground text-xs leading-relaxed font-normal">
                  {formatRecognition(item.recognition)}
                </p>
              </div>
            ) : null}

            {/* Technologies Used */}
            <div className="gap-1.99 flex w-full flex-col">
              <span className="text-muted-foreground text-xs font-medium">Technologies</span>
              <ul className="flex list-none flex-wrap gap-2 p-0">
                {item.skills.map((skill) => {
                  const icon = getExperienceTechIcon(skill)
                  return (
                    <li key={skill}>
                      <Badge
                        variant="outline"
                        className="flex h-auto items-center gap-1.5 px-3 py-1 text-sm font-medium"
                      >
                        {icon}
                        <span>{skill}</span>
                      </Badge>
                    </li>
                  )
                })}
              </ul>
            </div>
          </header>

          {/* Right Column: Narrative Overview & Key Contributions */}
          <section
            aria-label="Experience Details"
            className="flex flex-col gap-6 md:col-span-7 lg:col-span-8"
          >
            {/* Role Overview */}
            <div className="flex flex-col gap-2">
              <h3 className="text-foreground text-lg font-semibold tracking-tight">Overview</h3>
              <p className="text-foreground text-base leading-relaxed font-normal">
                {item.description}
              </p>
            </div>

            <Separator className="w-full" />

            {/* Key Contributions */}
            <div className="flex flex-col gap-3">
              <h3 className="text-foreground text-lg font-semibold tracking-tight">
                Key Contributions
              </h3>
              <ul className="text-foreground flex list-disc flex-col gap-3 pl-5 text-base leading-relaxed font-normal">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="text-foreground">
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </article>
      ))}
    </div>
  )
}
