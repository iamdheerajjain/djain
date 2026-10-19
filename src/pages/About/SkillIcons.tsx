import {
  CheckSquare,
  ClipboardCheck,
  Component,
  Database,
  FileText,
  Layers,
  Server,
  Workflow,
  Zap,
} from 'lucide-react'
import type { ComponentType, ReactNode } from 'react'
import {
  SiAndroidstudio,
  SiDocker,
  SiFastapi,
  SiGit,
  SiGnubash,
  SiGrafana,
  SiHtml5,
  SiJavascript,
  SiJenkins,
  SiJest,
  SiJira,
  SiKubernetes,
  SiLinux,
  SiPostman,
  SiPrometheus,
  SiReact,
  SiSwagger,
  SiTailwindcss,
  SiTestinglibrary,
  SiTypescript,
  SiVim,
} from 'react-icons/si'
import { TbBrandVscode } from 'react-icons/tb'

type IconComponent = ComponentType<{
  className?: string
  'aria-hidden'?: boolean | 'true' | 'false'
}>

const SKILL_ICON_MAP: Readonly<Record<string, IconComponent>> = {
  // Core Skills
  Agile: Workflow,
  'Agile Sprints': Workflow,
  SDLC: Layers,
  'Power Automate': Zap,
  'Shell Scripting (Bash)': SiGnubash,

  // Frontend
  HTML5: SiHtml5,
  'Tailwind CSS': SiTailwindcss,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  'React.js': SiReact,
  'Grommet UI': Component,
  Jest: SiJest,
  RTL: SiTestinglibrary,
  'React Testing Library': SiTestinglibrary,

  // Backend & Database
  FastAPI: SiFastapi,
  'RESTful API': Server,
  'REST APIs': Server,
  Postman: SiPostman,
  Swagger: SiSwagger,
  SQL: Database,

  // DevOps
  Linux: SiLinux,
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  Jenkins: SiJenkins,
  Prometheus: SiPrometheus,
  Grafana: SiGrafana,
  Loki: FileText,

  // Tools & QA
  JIRA: SiJira,
  SPIRA: CheckSquare,
  'UAT & SIT': ClipboardCheck,
  Git: SiGit,
  Vim: SiVim,
  VSC: TbBrandVscode,
  'Android Studios': SiAndroidstudio,
}

export function getSkillIcon(name: string): ReactNode {
  const Icon = SKILL_ICON_MAP[name]
  if (!Icon) {
    return null
  }
  return <Icon className="size-3.5 shrink-0" aria-hidden="true" />
}
