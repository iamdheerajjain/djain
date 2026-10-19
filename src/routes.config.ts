export const routeLoaders = {
  about: () => import('@/pages/About/AboutPage'),
  projects: () => import('@/pages/Projects/ProjectsPage'),
  projectDetail: () => import('@/pages/Projects/ProjectDetailPage'),
  experience: () => import('@/pages/Experience/ExperiencePage'),
  contact: () => import('@/pages/Contact/ContactPage'),
  notFound: () => import('@/pages/NotFound/NotFoundPage'),
} as const

export type RouteKey = keyof typeof routeLoaders
