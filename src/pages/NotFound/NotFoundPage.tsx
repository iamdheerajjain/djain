import { Button } from '@/components/ui/button'
import { ROUTES } from '@/data/routes'
import { Home } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <>
      <meta name="description" content="The page you are looking for does not exist." />
      <section className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-start justify-center gap-4 py-16">
        <header>
          <span className="text-muted-foreground text-sm font-medium">Error 404</span>
          <h1 className="text-foreground mt-2 text-3xl font-semibold tracking-tight md:text-5xl">
            Page Not Found
          </h1>
        </header>
        <p className="text-muted-foreground text-base leading-relaxed">
          The requested URL does not match any route in this application. It may have been moved,
          renamed, or deleted.
        </p>
        <div className="pt-4">
          <Button variant="default" asChild>
            <Link to={ROUTES.HOME}>
              <Home className="mr-2 size-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
