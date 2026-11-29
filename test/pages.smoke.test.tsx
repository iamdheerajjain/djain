import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import RootLayout from '@/components/layout/RootLayout'
import AboutPage from '@/pages/About/AboutPage'
import ContactPage from '@/pages/Contact/ContactPage'
import ExperiencePage from '@/pages/Experience/ExperiencePage'
import NotFoundPage from '@/pages/NotFound/NotFoundPage'
import ProjectDetailPage from '@/pages/Projects/ProjectDetailPage'
import ProjectsPage from '@/pages/Projects/ProjectsPage'
import { renderWithProviders } from './renderWithProviders'

describe('Page Smoke Tests', () => {
  it('renders RootLayout with AnimatedThemeToggler and BlurFade without crashing', () => {
    renderWithProviders(<RootLayout />)
    expect(screen.getAllByRole('button', { name: /switch to (light|dark) mode/i })).toHaveLength(2)
  })

  it('renders AboutPage without crashing', () => {
    renderWithProviders(<AboutPage />)
    expect(screen.getByRole('heading', { level: 1, name: /dheeraj jain/i })).toBeInTheDocument()
  })

  it('renders ProjectsPage without crashing', () => {
    renderWithProviders(<ProjectsPage />)
    expect(screen.getByRole('heading', { level: 1, name: /projects/i })).toBeInTheDocument()
  })

  it('renders ProjectDetailPage without crashing', () => {
    renderWithProviders(<ProjectDetailPage />, {
      initialEntries: ['/projects/clipbotic'],
    })
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  })

  it('renders ExperiencePage without crashing', () => {
    renderWithProviders(<ExperiencePage />)
    expect(screen.getByRole('heading', { level: 1, name: /experience/i })).toBeInTheDocument()
  })

  it('renders ContactPage without crashing', () => {
    renderWithProviders(<ContactPage />)
    expect(
      screen.getByRole('heading', { level: 1, name: /get in touch|contact/i }),
    ).toBeInTheDocument()
  })

  it('renders NotFoundPage without crashing', () => {
    renderWithProviders(<NotFoundPage />)
    expect(screen.getByRole('heading', { level: 1, name: /page not found/i })).toBeInTheDocument()
  })
})
