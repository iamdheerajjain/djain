import type { ReactNode } from 'react'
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

export function getProjectTechIcon(name: string): ReactNode {
  const iconClass = 'size-3.5 shrink-0'

  switch (name) {
    // Web & Frontend
    case 'Next.js':
      return <SiNextdotjs className={iconClass} aria-hidden="true" />
    case 'React':
      return <SiReact className={iconClass} aria-hidden="true" />
    case 'Vite':
      return <SiVite className={iconClass} aria-hidden="true" />
    case 'Tailwind CSS':
      return <SiTailwindcss className={iconClass} aria-hidden="true" />
    case 'TypeScript':
      return <SiTypescript className={iconClass} aria-hidden="true" />
    case 'Remotion':
      return <Film className={iconClass} aria-hidden="true" />

    // AI & Multimodal
    case 'Gemini AI':
      return <SiGooglegemini className={iconClass} aria-hidden="true" />
    case 'Deepgram':
      return <AudioWaveform className={iconClass} aria-hidden="true" />
    case 'RAG':
      return <FileSearch className={iconClass} aria-hidden="true" />
    case 'FFmpeg':
      return <SiFfmpeg className={iconClass} aria-hidden="true" />

    // Backend, Cloud & Database
    case 'Spring Boot':
      return <SiSpringboot className={iconClass} aria-hidden="true" />
    case 'Java':
      return <FaJava className={iconClass} aria-hidden="true" />
    case 'Passay':
      return <KeyRound className={iconClass} aria-hidden="true" />
    case 'REST API':
      return <Server className={iconClass} aria-hidden="true" />
    case 'Python':
      return <SiPython className={iconClass} aria-hidden="true" />
    case 'Flask':
      return <SiFlask className={iconClass} aria-hidden="true" />
    case 'Supabase':
      return <SiSupabase className={iconClass} aria-hidden="true" />
    case 'Firebase':
      return <SiFirebase className={iconClass} aria-hidden="true" />
    case 'Database Internals':
      return <Database className={iconClass} aria-hidden="true" />
    case 'Binary Storage':
      return <HardDrive className={iconClass} aria-hidden="true" />

    // DevOps & Infra
    case 'Kubernetes':
    case 'Kind':
      return <SiKubernetes className={iconClass} aria-hidden="true" />
    case 'Docker':
    case 'Docker Compose':
      return <SiDocker className={iconClass} aria-hidden="true" />
    case 'Jenkins':
      return <SiJenkins className={iconClass} aria-hidden="true" />
    case 'ArgoCD':
      return <SiArgo className={iconClass} aria-hidden="true" />
    case 'Prometheus':
      return <SiPrometheus className={iconClass} aria-hidden="true" />
    case 'Grafana':
      return <SiGrafana className={iconClass} aria-hidden="true" />
    case 'Loki':
      return <FileText className={iconClass} aria-hidden="true" />
    case 'Promtail':
      return <Activity className={iconClass} aria-hidden="true" />
    case 'Node Exporter':
      return <Server className={iconClass} aria-hidden="true" />
    case 'NGINX Ingress':
      return <SiNginx className={iconClass} aria-hidden="true" />
    case 'DevOps':
      return <InfinityIcon className={iconClass} aria-hidden="true" />
    case 'CI/CD':
      return <Workflow className={iconClass} aria-hidden="true" />

    // Systems & Languages
    case 'C++':
      return <SiCplusplus className={iconClass} aria-hidden="true" />
    case 'Linux':
      return <SiLinux className={iconClass} aria-hidden="true" />
    case 'Data Structures':
      return <Boxes className={iconClass} aria-hidden="true" />
    case 'POSIX APIs':
      return <Terminal className={iconClass} aria-hidden="true" />
    case 'Systems Programming':
      return <Cpu className={iconClass} aria-hidden="true" />

    default:
      return null
  }
}
