import type { ComponentType, ReactNode } from 'react'
import { FaJava } from 'react-icons/fa'
import {
  SiArgo,
  SiCplusplus,
  SiDocker,
  SiFfmpeg,
  SiFirebase,
  SiFlask,
  SiGooglegemini,
  SiGrafana,
  SiJenkins,
  SiKubernetes,
  SiLinux,
  SiNextdotjs,
  SiNginx,
  SiPrometheus,
  SiPython,
  SiReact,
  SiSpringboot,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from 'react-icons/si'
import {
  Activity,
  AudioWaveform,
  Boxes,
  Cpu,
  Database,
  FileSearch,
  FileText,
  Film,
  HardDrive,
  Infinity as InfinityIcon,
  KeyRound,
  Server,
  Terminal,
  Workflow,
} from 'lucide-react'

type IconComponent = ComponentType<{
  className?: string
  'aria-hidden'?: boolean | 'true' | 'false'
}>

const TECH_ICON_MAP: Readonly<Record<string, IconComponent>> = {
  // Web & Frontend
  'Next.js': SiNextdotjs,
  React: SiReact,
  Vite: SiVite,
  'Tailwind CSS': SiTailwindcss,
  TypeScript: SiTypescript,
  Remotion: Film,

  // AI & Multimodal
  'Gemini AI': SiGooglegemini,
  Deepgram: AudioWaveform,
  RAG: FileSearch,
  FFmpeg: SiFfmpeg,

  // Backend, Cloud & Database
  'Spring Boot': SiSpringboot,
  Java: FaJava,
  Passay: KeyRound,
  'REST API': Server,
  Python: SiPython,
  Flask: SiFlask,
  Supabase: SiSupabase,
  Firebase: SiFirebase,
  'Database Internals': Database,
  'Binary Storage': HardDrive,

  // DevOps & Infra
  Kubernetes: SiKubernetes,
  Kind: SiKubernetes,
  Docker: SiDocker,
  'Docker Compose': SiDocker,
  Jenkins: SiJenkins,
  ArgoCD: SiArgo,
  Prometheus: SiPrometheus,
  Grafana: SiGrafana,
  Loki: FileText,
  Promtail: Activity,
  'Node Exporter': Server,
  'NGINX Ingress': SiNginx,
  DevOps: InfinityIcon,
  'CI/CD': Workflow,

  // Systems & Languages
  'C++': SiCplusplus,
  Linux: SiLinux,
  'Data Structures': Boxes,
  'POSIX APIs': Terminal,
  'Systems Programming': Cpu,
}

export function getProjectTechIcon(name: string): ReactNode {
  const Icon = TECH_ICON_MAP[name]
  if (!Icon) {
    return null
  }
  return <Icon className="size-3.5 shrink-0" aria-hidden="true" />
}
