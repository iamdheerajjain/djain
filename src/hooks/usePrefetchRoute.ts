import { useCallback } from 'react'
import { routeLoaders, type RouteKey } from '@/routes.config'
import { ROUTES } from '@/data/routes'

const HREF_TO_ROUTE_KEY: Readonly<Record<string, RouteKey>> = {
  [ROUTES.HOME]: 'about',
  [ROUTES.ABOUT]: 'about',
  [ROUTES.PROJECTS]: 'projects',
  [ROUTES.EXPERIENCE]: 'experience',
  [ROUTES.CONTACT]: 'contact',
}

function resolveRouteKey(routeOrHref: string): RouteKey | undefined {
  if (routeOrHref in HREF_TO_ROUTE_KEY) {
    return HREF_TO_ROUTE_KEY[routeOrHref]
  }
  if (routeOrHref in routeLoaders) {
    return routeOrHref as RouteKey
  }
  return undefined
}

export function prefetchRoute(routeOrHref: string) {
  const key = resolveRouteKey(routeOrHref)
  if (!key) return
  const loader = routeLoaders[key]
  if (loader) {
    void loader().catch(() => undefined)
  }
}

export function usePrefetchRoute(routeOrHref?: string) {
  const prefetch = useCallback(() => {
    if (!routeOrHref) return
    prefetchRoute(routeOrHref)
  }, [routeOrHref])

  return {
    onMouseEnter: prefetch,
    onFocus: prefetch,
  }
}
