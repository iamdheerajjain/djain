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
        <RouterProvider router={router} />
        <Toaster position="top-center" />
      </ThemeProvider>
    </ErrorBoundary>
  )
}

export default App
