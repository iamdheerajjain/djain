import { ExperienceTable } from './ExperienceTable'

export default function ExperiencePage() {
  return (
    <>
      <meta
        name="description"
        content="Work history, roles, key contributions, and technologies used."
      />
      <article className="flex flex-col gap-6">
        <header className="flex flex-col gap-2">
          <h1 className="text-foreground text-3xl font-semibold tracking-tight md:text-5xl">
            Experience
          </h1>
        </header>

        <ExperienceTable />
      </article>
    </>
  )
}
