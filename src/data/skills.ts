import type { Skill } from '@/types/portfolio'

export const skills: readonly Skill[] = [
  // Core Skills
  { name: 'Agile', category: 'Core Skills' },
  { name: 'SDLC', category: 'Core Skills' },
  { name: 'Power Automate', category: 'Core Skills' },
  { name: 'Shell Scripting (Bash)', category: 'Core Skills' },

  // Frontend
  { name: 'HTML5', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'React.js', category: 'Frontend' },
  { name: 'Grommet UI', category: 'Frontend' },

  // Backend & Database
  { name: 'FastAPI', category: 'Backend & Database' },
  { name: 'RESTful API', category: 'Backend & Database' },
  { name: 'Postman', category: 'Backend & Database' },
  { name: 'Swagger', category: 'Backend & Database' },
  { name: 'SQL', category: 'Backend & Database' },

  // Devops
  { name: 'Linux', category: 'Devops' },
  { name: 'Docker', category: 'Devops' },
  { name: 'Kubernetes', category: 'Devops' },
  { name: 'Jenkins', category: 'Devops' },
  { name: 'Prometheus', category: 'Devops' },
  { name: 'Grafana', category: 'Devops' },
  { name: 'Loki', category: 'Devops' },

  // Tools
  { name: 'JIRA', category: 'Tools' },
  { name: 'SPIRA', category: 'Tools' },
  { name: 'Git', category: 'Tools' },
  { name: 'Vim', category: 'Tools' },
  { name: 'VSC', category: 'Tools' },
  { name: 'Android Studios', category: 'Tools' },
] as const
