import { lazy, Suspense, type ComponentType } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { Skeleton } from '@/components/ui/skeleton'
import RootLayout from '@/components/layout/RootLayout'
import { RouteErrorFallback } from '@/components/layout/RouteErrorFallback'
import { ROUTES } from '@/data/routes'

import { routeLoaders } from '@/routes.config'

const AboutPage = lazy(routeLoaders.about)
const ProjectsPage = lazy(routeLoaders.projects)
const ProjectDetailPage = lazy(routeLoaders.projectDetail)
const ExperiencePage = lazy(routeLoaders.experience)
const ContactPage = lazy(routeLoaders.contact)
const NotFoundPage = lazy(routeLoaders.notFound)

function RouteLoadingFallback() {
  return (
    <div className="flex flex-col gap-6 py-8" role="status" aria-label="Loading page content">
      <Skeleton className="h-10 w-48" />
      <Skeleton className="h-4 w-96 max-w-full" />
      <div className="grid grid-cols-1 gap-4 pt-6 md:grid-cols-2">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    </div>
  )
}

function withSuspense(Component: ComponentType) {
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <Component />
    </Suspense>
  )
}

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <RootLayout />,
    errorElement: <RouteErrorFallback />,
    children: [
      {
        index: true,
        element: withSuspense(AboutPage),
      },
      {
        path: ROUTES.ABOUT.slice(1),
        element: withSuspense(AboutPage),
      },
      {
        path: ROUTES.PROJECTS.slice(1),
        element: withSuspense(ProjectsPage),
      },
      {
        path: ROUTES.PROJECT_DETAIL.slice(1),
        element: withSuspense(ProjectDetailPage),
      },
      {
        path: ROUTES.EXPERIENCE.slice(1),
        element: withSuspense(ExperiencePage),
      },
      {
        path: ROUTES.CONTACT.slice(1),
        element: withSuspense(ContactPage),
      },
      {
        path: ROUTES.NOT_FOUND,
        element: withSuspense(NotFoundPage),
      },
    ],
  },
])
