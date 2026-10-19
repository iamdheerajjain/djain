export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  PROJECTS: '/projects',
  PROJECT_DETAIL: '/projects/:id',
  EXPERIENCE: '/experience',
  CONTACT: '/contact',
  NOT_FOUND: '*',
} as const

export const projectDetailPath = (id: string): string => `/projects/${encodeURIComponent(id)}`
