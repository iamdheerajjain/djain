import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useLocalTime } from '@/hooks/useLocalTime'
import { Cloud, Cpu, Clock, Database, Infinity as InfinityIcon, Layers } from 'lucide-react'
import { ContactForm } from './ContactForm'

const COLLABORATION_AREAS = [
  { name: 'Full Stack Development', icon: Layers },
  { name: 'Devops', icon: InfinityIcon },
  { name: 'Systems', icon: Cpu },
  { name: 'Cloud Architecture', icon: Cloud },
  { name: 'Database', icon: Database },
] as const

function ContactTimeDisplay() {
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
}

export default function ContactPage() {
  return (
    <>
      <meta
        name="description"
        content="Get in touch for technical inquiries, architecture consultations, or professional collaboration."
      />
      <article className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
        {/* Left column: Sticky contact identity & engagement parameters */}
        <header className="flex flex-col items-start gap-4 md:sticky md:top-24 md:col-span-5 md:self-start lg:col-span-4">
          <div className="flex flex-col gap-1.5">
            <h1 className="text-foreground text-3xl font-semibold tracking-tight md:text-5xl">
              Get in touch
            </h1>
          </div>

          <Separator className="w-full" />

          <section
            aria-label="Engagement Parameters"
            className="flex w-full flex-col gap-3 text-sm"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground text-xs">Current Availability</span>
              <span className="text-foreground font-medium">Open to SDE &amp; DevOps Roles</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground text-xs">Current Location</span>
              <span className="text-foreground font-medium">Bengaluru, Karnataka, India</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground text-xs">Work Arrangement</span>
              <span className="text-foreground font-medium">Remote, Hybrid, or Relocation</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground text-xs">
                Operating Timezone &amp; Local Time
              </span>
              <ContactTimeDisplay />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground text-xs">Response Window</span>
              <span className="text-foreground font-medium">Within 24–48 business hours</span>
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
        </header>

        {/* Right column: Message form */}
        <section
          aria-label="Send a message"
          className="flex flex-col gap-6 md:col-span-7 lg:col-span-8"
        >
          <ContactForm />
        </section>
      </article>
    </>
  )
}
