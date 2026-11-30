export interface Profile {
  readonly name: string
  readonly role: string
  readonly location: string
  readonly bio: string
  readonly intro: string
  readonly avatarUrl?: string
}

export type SkillCategory = 'Core Skills' | 'Frontend' | 'Backend & Database' | 'Devops' | 'Tools'

export interface Skill {
  readonly name: string
  readonly category: SkillCategory
}

export interface ProjectSection {
  readonly problem: string
  readonly keyFeatures?: string
  readonly approach: string
  readonly outcome: string
}

export interface Project {
  readonly id: string
  readonly title: string
  readonly tagline: string
  readonly type?: string
  readonly description: string
  readonly tech: readonly string[]
  readonly repoUrl?: string
  readonly liveUrl?: string
  readonly year: number
  readonly sections: ProjectSection
  readonly previewImage?: string
}

export interface Experience {
  readonly id: string
  readonly role: string
  readonly company: string
  readonly client?: string
  readonly location: string
  readonly period: string
  readonly description: string
  readonly highlights: readonly string[]
  readonly skills: readonly string[]
  readonly recognition?: string
}

export interface Education {
  readonly title: string
  readonly score: string
}

export interface Social {
  readonly platform: 'resume' | 'github' | 'linkedin' | 'email'
  readonly label: string
  readonly url: string
}
