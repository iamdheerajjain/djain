import { Badge } from '@/components/ui/badge'
import { BlurFade } from '@/components/ui/blur-fade'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { skills } from '@/data/skills'
import { groupBy } from '@/lib/array'
import { memo } from 'react'
import { getSkillIcon } from './SkillIcons'

const groupedSkills = groupBy(skills, (s) => s.category)
const categories = Object.keys(groupedSkills) as (keyof typeof groupedSkills)[]

export const AboutTabs = memo(function AboutTabs() {
  return (
    <div className="w-full">
      <Tabs defaultValue="background" className="w-full">
        <TabsList className="mb-8 grid w-full max-w-xs grid-cols-2">
          <TabsTrigger
            value="background"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground dark:data-[state=active]:bg-primary dark:data-[state=active]:text-primary-foreground transition-all dark:data-[state=active]:border-transparent"
          >
            Background
          </TabsTrigger>
          <TabsTrigger
            value="skills"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground dark:data-[state=active]:bg-primary dark:data-[state=active]:text-primary-foreground transition-all dark:data-[state=active]:border-transparent"
          >
            Skills
          </TabsTrigger>
        </TabsList>

        <TabsContent value="background" className="flex flex-col gap-6">
          <BlurFade blur="0px" duration={0.2} offset={4} direction="up">
            <section className="text-foreground flex flex-col gap-4 text-base leading-relaxed">
              <p className="text-foreground">
                I am an SDE Intern at Mphasis and a final-year Computer Science Engineering student
                with a solid foundation in modern full-stack development and cloud-native DevOps. My
                engineering approach connects responsive user-facing interfaces with resilient
                underlying infrastructure, treating automated delivery pipelines, container
                orchestration, and production observability as core deliverables.
              </p>
              <p className="text-foreground">
                Currently on the HPE client engagement, I develop production React.js applications
                and reusable component libraries styled strictly against enterprise design token
                standards. I focus heavily on frontend reliability—authoring comprehensive unit
                tests with Jest and RTL, extracting custom hooks, implementing multi-language
                localization, and collaborating in Agile sprint cycles.
              </p>
              <p className="text-foreground">
                Across systems and cloud environments, I architect automated CI/CD pipelines with
                Jenkins, Docker, and Linux shell scripting. I deploy and orchestrate containerized
                workloads on Kubernetes, leveraging GitOps practices via ArgoCD to keep declarative
                application manifests continuously synchronized with code repositories.
              </p>
              <p className="text-foreground">
                To ensure high availability and operational visibility, I configure end-to-end
                monitoring stacks using Prometheus, Grafana, Loki, and Promtail. By implementing
                custom metrics exporters and automated anomaly alerting, I help maintain real-time
                system health and ensure high service reliability under production load. I love
                coding.
              </p>
            </section>
          </BlurFade>
        </TabsContent>

        <TabsContent value="skills" className="flex flex-col gap-8">
          <BlurFade blur="0px" duration={0.2} offset={4} direction="up">
            <div className="flex flex-col gap-8">
              {categories.map((category) => {
                const categorySkills = groupedSkills[category] ?? []
                return (
                  <section key={category} className="flex flex-col gap-3">
                    <h3 className="text-foreground text-sm font-semibold tracking-wide">
                      {category}
                    </h3>
                    <ul className="flex list-none flex-wrap gap-2 p-0">
                      {categorySkills.map((skill) => (
                        <li key={skill.name}>
                          <Badge
                            variant="outline"
                            className="flex h-auto items-center gap-1.5 px-3 py-1 text-sm font-medium"
                          >
                            {getSkillIcon(skill.name)}
                            <span>{skill.name}</span>
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  </section>
                )
              })}
            </div>
          </BlurFade>
        </TabsContent>
      </Tabs>
    </div>
  )
})
