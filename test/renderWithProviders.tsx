import type * as React from 'react'
import { render, type RenderOptions } from '@testing-library/react'
import { MotionConfig } from 'motion/react'
import { MemoryRouter, type MemoryRouterProps } from 'react-router-dom'
import { ThemeProvider } from '@/components/ThemeProvider'

export interface ExtendedRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  readonly initialEntries?: MemoryRouterProps['initialEntries']
}

export function renderWithProviders(ui: React.ReactElement, options: ExtendedRenderOptions = {}) {
  const { initialEntries = ['/'], ...renderOptions } = options

  function Wrapper({ children }: { readonly children: React.ReactNode }) {
    return (
      <MemoryRouter initialEntries={initialEntries}>
        <ThemeProvider>
          <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </ThemeProvider>
      </MemoryRouter>
    )
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions })
}
