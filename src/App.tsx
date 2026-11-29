import { MotionConfig } from 'motion/react'
import { ErrorBoundary } from 'react-error-boundary'
import { RouterProvider } from 'react-router-dom'
import { RouteErrorFallback } from '@/components/layout/RouteErrorFallback'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Toaster } from '@/components/ui/sonner'
import { router } from './router'

export function App() {
  return (
    <ErrorBoundary FallbackComponent={RouteErrorFallback}>
      <ThemeProvider>
        <MotionConfig reducedMotion="user">
          <RouterProvider router={router} />
          <Toaster position="top-center" />
        </MotionConfig>
      </ThemeProvider>
    </ErrorBoundary>
  )
}

export default App
