import type { ReactNode } from 'react'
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
  SiJira,
  SiKubernetes,
  SiLinux,
  SiPostman,
  SiPrometheus,
  SiReact,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
  SiVim,
} from 'react-icons/si'
import { TbBrandVscode } from 'react-icons/tb'
import {
  CheckSquare,
  Component,
  Database,
  FileText,
  Layers,
  Server,
  Workflow,
  Zap,
} from 'lucide-react'

export function getSkillIcon(name: string): ReactNode {
  const iconClass = 'size-3.5 shrink-0'

  switch (name) {
    // Core Skills
    case 'Agile':
      return <Workflow className={iconClass} aria-hidden="true" />
    case 'SDLC':
      return <Layers className={iconClass} aria-hidden="true" />
    case 'Power Automate':
      return <Zap className={iconClass} aria-hidden="true" />
    case 'Shell Scripting (Bash)':
      return <SiGnubash className={iconClass} aria-hidden="true" />

    // Frontend
    case 'HTML5':
      return <SiHtml5 className={iconClass} aria-hidden="true" />
    case 'Tailwind CSS':
      return <SiTailwindcss className={iconClass} aria-hidden="true" />
    case 'JavaScript':
      return <SiJavascript className={iconClass} aria-hidden="true" />
    case 'TypeScript':
      return <SiTypescript className={iconClass} aria-hidden="true" />
    case 'React.js':
      return <SiReact className={iconClass} aria-hidden="true" />
    case 'Grommet UI':
      return <Component className={iconClass} aria-hidden="true" />

    // Backend & Database
    case 'FastAPI':
      return <SiFastapi className={iconClass} aria-hidden="true" />
    case 'RESTful API':
      return <Server className={iconClass} aria-hidden="true" />
    case 'Postman':
      return <SiPostman className={iconClass} aria-hidden="true" />
    case 'Swagger':
      return <SiSwagger className={iconClass} aria-hidden="true" />
    case 'SQL':
      return <Database className={iconClass} aria-hidden="true" />

    // Devops
    case 'Linux':
      return <SiLinux className={iconClass} aria-hidden="true" />
    case 'Docker':
      return <SiDocker className={iconClass} aria-hidden="true" />
    case 'Kubernetes':
      return <SiKubernetes className={iconClass} aria-hidden="true" />
    case 'Jenkins':
      return <SiJenkins className={iconClass} aria-hidden="true" />
    case 'Prometheus':
      return <SiPrometheus className={iconClass} aria-hidden="true" />
    case 'Grafana':
      return <SiGrafana className={iconClass} aria-hidden="true" />
    case 'Loki':
      return <FileText className={iconClass} aria-hidden="true" />

    // Tools
    case 'JIRA':
      return <SiJira className={iconClass} aria-hidden="true" />
    case 'SPIRA':
      return <CheckSquare className={iconClass} aria-hidden="true" />
    case 'Git':
      return <SiGit className={iconClass} aria-hidden="true" />
    case 'Vim':
      return <SiVim className={iconClass} aria-hidden="true" />
    case 'VSC':
      return <TbBrandVscode className={iconClass} aria-hidden="true" />
    case 'Android Studios':
      return <SiAndroidstudio className={iconClass} aria-hidden="true" />

    default:
      return null
  }
}
