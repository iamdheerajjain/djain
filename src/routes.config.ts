import AboutPage from '@/pages/About/AboutPage'
import ContactPage from '@/pages/Contact/ContactPage'
import ExperiencePage from '@/pages/Experience/ExperiencePage'
import NotFoundPage from '@/pages/NotFound/NotFoundPage'
import ProjectDetailPage from '@/pages/Projects/ProjectDetailPage'
import ProjectsPage from '@/pages/Projects/ProjectsPage'

export const routeLoaders = {
  about: () => Promise.resolve({ default: AboutPage }),
  projects: () => Promise.resolve({ default: ProjectsPage }),
  projectDetail: () => Promise.resolve({ default: ProjectDetailPage }),
  experience: () => Promise.resolve({ default: ExperiencePage }),
  contact: () => Promise.resolve({ default: ContactPage }),
  notFound: () => Promise.resolve({ default: NotFoundPage }),
} as const

export type RouteKey = keyof typeof routeLoaders
