import { Badge } from '@/components/ui/badge'
import { skills } from '@/data/skills'
import { groupBy } from '@/lib/array'
import { memo } from 'react'
import { getSkillIcon } from './SkillIcons'

const groupedSkills = groupBy(skills, (s) => s.category)
const categories = Object.keys(groupedSkills) as (keyof typeof groupedSkills)[]

export const AboutSkills = memo(function AboutSkills() {
  return (
    <div className="flex flex-col gap-8">
      {categories.map((category) => {
        const categorySkills = groupedSkills[category] ?? []
        return (
          <section key={category} className="flex flex-col gap-3">
            <h3 className="text-foreground text-sm font-semibold tracking-wide">{category}</h3>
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
  )
})
