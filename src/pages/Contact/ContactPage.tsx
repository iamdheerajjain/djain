import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useLocalTime } from '@/hooks/useLocalTime'
import {
  Clock,
  Cloud,
  Cpu,
  Database,
  Download,
  Infinity as InfinityIcon,
  Layers,
  type LucideIcon,
} from 'lucide-react'
import { memo } from 'react'
import { ContactForm } from './ContactForm'

interface CollaborationArea {
  readonly name: string
  readonly icon: LucideIcon
}

const COLLABORATION_AREAS: readonly CollaborationArea[] = [
  { name: 'Full Stack Development', icon: Layers },
  { name: 'Devops', icon: InfinityIcon },
  { name: 'Systems', icon: Cpu },
  { name: 'Cloud Architecture', icon: Cloud },
  { name: 'Database', icon: Database },
]

function handleDownloadResume(): void {
  const link = document.createElement('a')
  link.href = '/Dheeraj_Jain_Resume.pdf'
  link.setAttribute('download', 'Dheeraj_Jain_Resume.pdf')
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

const ContactTimeDisplay = memo(function ContactTimeDisplay() {
  const localTime = useLocalTime()
  return (
    <div className="flex items-center gap-1.5">
      <Clock className="text-muted-foreground size-3.5 shrink-0" aria-hidden="true" />
      <span className="text-foreground font-medium">
        {localTime.time} {localTime.timezone}
      </span>
      <span className="text-muted-foreground text-xs">
        · {localTime.statusText} ({localTime.utcOffset})
      </span>
    </div>
  )
})

export default function ContactPage() {
  return (
    <>
      <meta
        name="description"
        content="Get in touch for technical inquiries, architecture consultations, or professional collaboration."
      />
      <article className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Direct parameters & collaboration areas */}
        <header className="flex flex-col items-start justify-between gap-6 lg:col-span-5">
          <div className="flex w-full flex-col items-start gap-4">
            <div className="flex flex-col gap-1.5">
              <h1 className="text-foreground text-3xl font-semibold tracking-tight md:text-5xl">
                Get in touch
              </h1>
            </div>

            <Separator className="w-full" />

            {/* Parameters: 2x2 grid + full-width timezone */}
            <section
              aria-label="Engagement Parameters"
              className="grid w-full grid-cols-2 gap-x-6 gap-y-4 text-sm"
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-muted-foreground text-xs">Current Availability</span>
                <span className="text-foreground leading-snug font-medium">
                  Open to SDE &amp; DevOps Roles
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="text-muted-foreground text-xs">Current Location</span>
                <span className="text-foreground leading-snug font-medium">
                  Bengaluru, Karnataka, India
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="text-muted-foreground text-xs">Work Arrangement</span>
                <span className="text-foreground leading-snug font-medium">
                  Remote, Hybrid, or Relocation
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="text-muted-foreground text-xs">Response Window</span>
                <span className="text-foreground leading-snug font-medium">
                  Within 24–48 business hours
                </span>
              </div>

              <div className="col-span-2 flex flex-col gap-0.5 pt-1">
                <span className="text-muted-foreground text-xs">
                  Operating Timezone &amp; Local Time
                </span>
                <ContactTimeDisplay />
              </div>
            </section>

            <Separator className="w-full" />

            {/* Collaboration Areas */}
            <div className="flex w-full flex-col gap-2">
              <span className="text-muted-foreground text-xs font-medium">Collaboration Areas</span>
              <ul className="flex list-none flex-wrap gap-2 p-0">
                {COLLABORATION_AREAS.map(({ name, icon: Icon }) => (
                  <li key={name}>
                    <Badge
                      variant="outline"
                      className="flex h-auto items-center gap-1.5 px-3 py-1 text-sm font-medium"
                    >
                      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>{name}</span>
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Resume Download Section aligned to the same bottom row as Send Message */}
          <div className="flex w-full flex-col gap-2 pt-4 lg:pt-0">
            <span className="text-muted-foreground text-xs font-medium">Resume</span>
            <Button
              type="button"
              variant="outline"
              onClick={handleDownloadResume}
              aria-label="Download Resume (PDF)"
              className="hover:border-primary hover:bg-primary hover:text-primary-foreground dark:hover:border-primary dark:hover:bg-primary dark:hover:text-primary-foreground w-full transition-colors"
            >
              <Download className="mr-2 size-4" aria-hidden="true" />
              <span>Download Resume</span>
            </Button>
          </div>
        </header>

        {/* Right Column: Interactive Form */}
        <section aria-label="Send a message" className="flex flex-col gap-6 lg:col-span-7">
          <ContactForm />
        </section>
      </article>
    </>
  )
}
