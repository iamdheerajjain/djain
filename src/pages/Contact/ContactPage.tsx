import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Cloud,
  Cpu,
  Database,
  Infinity as InfinityIcon,
  Layers,
  type LucideIcon,
} from 'lucide-react'
import { ContactForm } from './ContactForm'

interface CollaborationArea {
  readonly name: string
  readonly icon: LucideIcon
}

const COLLABORATION_AREAS: readonly CollaborationArea[] = [
  { name: 'Full Stack Development', icon: Layers },
  { name: 'DevOps', icon: InfinityIcon },
  { name: 'Systems', icon: Cpu },
  { name: 'Cloud Architecture', icon: Cloud },
  { name: 'Database', icon: Database },
]

export default function ContactPage() {
  return (
    <>
      <meta
        name="description"
        content="Get in touch for technical inquiries, architecture consultations, or professional collaboration."
      />
      <article className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left column: intro + collaboration areas + live time + direct channels */}
        <header className="flex flex-col gap-6 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
          <h1 className="text-foreground text-3xl font-semibold tracking-tight md:text-5xl">
            Get in touch
          </h1>

          <Separator />

          <blockquote className="border-primary/50 text-muted-foreground border-l-2 pl-4 text-base leading-relaxed italic">
            People can&apos;t use you if you&apos;re useless.
          </blockquote>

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

        {/* Right column: message form */}
        <section aria-label="Send a message" className="flex flex-col gap-6 lg:col-span-7">
          <ContactForm />
        </section>
      </article>
    </>
  )
}
