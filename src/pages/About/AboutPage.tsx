import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { profile } from '@/data/profile'
import { useLocalTime } from '@/hooks/useLocalTime'
import { Clock, MapPin } from 'lucide-react'
import { AboutSkills } from './AboutSkills'

function ProfileTimeDisplay() {
  const localTime = useLocalTime()
  return (
    <div className="flex items-center gap-1">
      <Clock className="size-3.5 shrink-0" aria-hidden="true" />
      <span>
        {localTime.time} {localTime.timezone}
      </span>
    </div>
  )
}

export default function AboutPage() {
  return (
    <>
      <meta
        name="description"
        content="Personal engineering portfolio and background of Dheeraj Jain B, Software Engineer and DevOps Practitioner."
      />
      <article className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8 lg:gap-10">
        {/* Left column: identity + background */}
        <header className="flex flex-col gap-6 md:sticky md:top-24 md:col-span-5 md:self-start lg:col-span-4">
          <Avatar className="border-border size-65 self-start border after:rounded-lg md:size-72 lg:size-80">
            <AvatarImage
              src="/avatar.webp"
              alt={profile.name}
              width={320}
              height={320}
              fetchPriority="high"
              className="rounded-lg"
            />
            <AvatarFallback className="text-foreground font-semibold">DJ</AvatarFallback>
          </Avatar>

          <div className="flex w-full flex-col gap-1.5">
            <h1 className="text-foreground text-3xl font-semibold tracking-tight md:text-5xl">
              {profile.name}
            </h1>
            <p className="text-muted-foreground text-base font-normal">{profile.role}</p>
            <div className="text-muted-foreground flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
              <div className="flex items-center gap-1">
                <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{profile.location}</span>
              </div>
              <span className="hidden sm:inline">·</span>
              <ProfileTimeDisplay />
            </div>
          </div>
        </header>

        {/* Right column: bio + skills */}
        <section aria-label="Skills" className="md:col-span-7 lg:col-span-8">
          <div className="flex flex-col gap-6">
            <p className="text-foreground text-sm leading-relaxed">{profile.bio}</p>
            <Separator />
            <AboutSkills />
          </div>
        </section>
      </article>
    </>
  )
}
