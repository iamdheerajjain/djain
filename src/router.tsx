import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '@/components/layout/RootLayout'
import { RouteErrorFallback } from '@/components/layout/RouteErrorFallback'
import { ROUTES } from '@/data/routes'
import AboutPage from '@/pages/About/AboutPage'
import ContactPage from '@/pages/Contact/ContactPage'
import ExperiencePage from '@/pages/Experience/ExperiencePage'
import NotFoundPage from '@/pages/NotFound/NotFoundPage'
import ProjectDetailPage from '@/pages/Projects/ProjectDetailPage'
import ProjectsPage from '@/pages/Projects/ProjectsPage'

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <RootLayout />,
    errorElement: <RouteErrorFallback />,
    children: [
      {
        index: true,
        element: <AboutPage />,
      },
      {
        path: ROUTES.ABOUT.slice(1),
        element: <AboutPage />,
      },
      {
        path: ROUTES.PROJECTS.slice(1),
        element: <ProjectsPage />,
      },
      {
        path: ROUTES.PROJECT_DETAIL.slice(1),
        element: <ProjectDetailPage />,
      },
      {
        path: ROUTES.EXPERIENCE.slice(1),
        element: <ExperiencePage />,
      },
      {
        path: ROUTES.CONTACT.slice(1),
        element: <ContactPage />,
      },
      {
        path: ROUTES.NOT_FOUND,
        element: <NotFoundPage />,
      },
    ],
  },
])
