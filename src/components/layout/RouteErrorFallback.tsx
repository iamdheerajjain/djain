import { AlertCircle, RefreshCw, Home } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/data/routes'

export interface RouteErrorFallbackProps {
  readonly error?: unknown
  readonly resetErrorBoundary?: () => void
}

export function RouteErrorFallback({ error, resetErrorBoundary }: RouteErrorFallbackProps) {
  const errorMessage =
    error instanceof Error ? error.message : 'An unexpected application error occurred.'

  return (
    <section className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-start justify-center px-4 py-16">
      <header className="flex items-center gap-3">
        <AlertCircle className="text-foreground size-6" aria-hidden="true" />
        <h1 className="text-foreground text-2xl font-semibold tracking-tight md:text-3xl">
          Application Error
        </h1>
      </header>
      <p className="text-muted-foreground mt-4 text-base leading-relaxed">{errorMessage}</p>
      <nav aria-label="Error recovery actions" className="mt-8 flex flex-wrap items-center gap-4">
        {resetErrorBoundary ? (
          <Button variant="default" onClick={resetErrorBoundary}>
            <RefreshCw className="mr-2 size-4" aria-hidden="true" />
            Try again
          </Button>
        ) : null}
        <Button variant="outline" asChild>
          <Link to={ROUTES.HOME}>
            <Home className="mr-2 size-4" aria-hidden="true" />
            Return to Home
          </Link>
        </Button>
      </nav>
    </section>
  )
}
