import { ROUTES } from '@/data/routes'
import type { NavItem } from '@/types/navigation'

export interface SiteConfig {
  readonly name: string
  readonly title: string
  readonly description: string
  readonly url: string
  readonly navItems: readonly NavItem[]
}

export const siteConfig: SiteConfig = {
  name: 'Dheeraj Jain',
  title: 'Dheeraj Jain | Portfolio',
  description: 'Enterprise personal portfolio and engineering showcase.',
  url: 'https://example.com',
  navItems: [
    { title: 'About', href: ROUTES.HOME },
    { title: 'Projects', href: ROUTES.PROJECTS },
    { title: 'Experience', href: ROUTES.EXPERIENCE },
    { title: 'Contact', href: ROUTES.CONTACT },
  ],
} as const
