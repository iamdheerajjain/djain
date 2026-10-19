import { Separator } from '@/components/ui/separator'
import { useLocalTime } from '@/hooks/useLocalTime'
import { Clock } from 'lucide-react'
import { ContactForm } from './ContactForm'

export default function ContactPage() {
  const localTime = useLocalTime()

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
              <span className="text-muted-foreground text-xs">Location</span>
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
              <div className="flex items-center gap-1.5">
                <Clock className="text-muted-foreground size-3.5 shrink-0" aria-hidden="true" />
                <span className="text-foreground font-medium">
                  {localTime.time} {localTime.timezone}
                </span>
                <span className="text-muted-foreground text-xs">
                  · {localTime.statusText} ({localTime.utcOffset})
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-muted-foreground text-xs">Response Window</span>
              <span className="text-foreground font-medium">Within 24–48 business hours</span>
            </div>
          </section>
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
