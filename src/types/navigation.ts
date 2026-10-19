export type RouteKey =
  'home' | 'about' | 'projects' | 'projectDetail' | 'experience' | 'contact' | 'notFound'

export interface NavItem {
  readonly title: string
  readonly href: string
  readonly description?: string
}
