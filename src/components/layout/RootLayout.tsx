import { SocialLinks } from '@/components/SocialLinks'
import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { ROUTES } from '@/data/routes'
import { siteConfig } from '@/data/site'
import { prefetchRoute } from '@/hooks/usePrefetchRoute'
import { useTheme } from '@/hooks/useTheme'
import { Menu } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

const THEME_TOGGLER_CLASSES =
  'text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors focus-visible:ring-2 focus-visible:outline-none active:scale-[0.97] md:size-9 [&_svg]:size-4'

export default function RootLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const { resolvedTheme, setTheme } = useTheme()

  const isDarkMode = resolvedTheme === 'dark'
  const themeToggleLabel = `Switch to ${isDarkMode ? 'light' : 'dark'} mode`

  return (
    <div className="bg-background text-foreground selection:bg-primary selection:text-primary-foreground flex min-h-dvh flex-col font-sans">
      {/* Accessible skip link */}
      <a
        href="#main-content"
        className="focus:bg-background focus:text-foreground focus:ring-ring sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:px-4 focus:py-2 focus:ring-2 focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Header: sticky on viewports ≥32rem tall; scrolls away on short landscape phones */}
      <header className="border-border bg-background/95 top-0 z-40 w-full border-b [@media(min-height:32rem)]:sticky">
        <div className="mx-auto flex h-14 max-w-[96rem] items-center justify-between px-4 sm:px-6 md:h-16 lg:px-10 2xl:px-16">
          <Link
            to={ROUTES.HOME}
            className="text-foreground focus-visible:ring-ring inline-flex min-h-11 min-w-0 items-center truncate text-base font-semibold tracking-tight hover:opacity-85 focus-visible:ring-2 focus-visible:outline-none"
          >
            {siteConfig.name}
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary desktop navigation"
            className="hidden items-center gap-6 md:flex"
          >
            <ul className="m-0 flex list-none items-center gap-1 p-0">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <NavLink
                    to={item.href}
                    end={item.href === ROUTES.HOME}
                    onMouseEnter={() => prefetchRoute(item.href)}
                    onFocus={() => prefetchRoute(item.href)}
                    className={({ isActive }) =>
                      `hover:text-foreground focus-visible:ring-ring inline-flex h-9 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none ${
                        isActive
                          ? 'text-foreground decoration-primary underline underline-offset-4'
                          : 'text-muted-foreground'
                      }`
                    }
                  >
                    {item.title}
                  </NavLink>
                </li>
              ))}
            </ul>

            <AnimatedThemeToggler
              theme={resolvedTheme}
              onThemeChange={setTheme}
              duration={250}
              aria-label={themeToggleLabel}
              className={THEME_TOGGLER_CLASSES}
            />
          </nav>

          {/* Mobile Header Controls */}
          <div className="flex shrink-0 items-center gap-2 md:hidden">
            <AnimatedThemeToggler
              theme={resolvedTheme}
              onThemeChange={setTheme}
              duration={250}
              aria-label={themeToggleLabel}
              className={THEME_TOGGLER_CLASSES}
            />

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-11"
                  aria-label="Open mobile navigation menu"
                >
                  <Menu className="text-foreground size-5" aria-hidden="true" />
                  <span className="sr-only">Open navigation menu</span>
                </Button>
              </SheetTrigger>
              {/* Sheet is capped and scrolls inside itself */}
              <SheetContent
                side="right"
                className="flex w-[min(18rem,85vw)] flex-col overflow-y-auto"
              >
                <SheetHeader>
                  <SheetTitle className="text-foreground text-left text-base font-semibold">
                    Navigation
                  </SheetTitle>
                </SheetHeader>
                <nav
                  aria-label="Primary mobile navigation"
                  className="mt-6 flex flex-col gap-2 overflow-y-auto"
                >
                  {siteConfig.navItems.map((item) => (
                    <NavLink
                      key={item.href}
                      to={item.href}
                      end={item.href === ROUTES.HOME}
                      onMouseEnter={() => prefetchRoute(item.href)}
                      onFocus={() => prefetchRoute(item.href)}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `hover:bg-muted flex min-h-11 items-center rounded-md px-3 text-base font-medium transition-colors ${
                          isActive
                            ? 'text-foreground decoration-primary underline underline-offset-4'
                            : 'text-muted-foreground'
                        }`
                      }
                    >
                      {item.title}
                    </NavLink>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-[96rem] flex-1 px-4 py-8 focus:outline-none sm:px-6 md:py-11.5 lg:px-10 2xl:px-16"
      >
        <div key={pathname}>
          <Outlet />
        </div>
      </main>

      {/* Footer */}
      <footer
        className="border-border bg-background border-t"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-10 2xl:px-16">
          {/* Mobile (< md): stacked — meta text then 2-column full-width button grid */}
          <div className="flex flex-col gap-4 py-5 md:hidden">
            <div className="text-muted-foreground flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs">
              <span className="text-foreground text-sm font-normal">
                © {new Date().getFullYear()}
              </span>
              <span aria-hidden="true">·</span>
              <span>Software Development Engineer</span>
              <span aria-hidden="true">·</span>
              <span>Bengaluru, India</span>
            </div>
            <nav aria-label="Social connections" className="w-full">
              <SocialLinks grid />
            </nav>
          </div>

          {/* md+: single row — text left, links right, wraps if needed */}
          <div className="hidden h-16 flex-wrap items-center justify-between gap-x-4 gap-y-2 md:flex">
            <div className="flex items-center gap-2">
              <span className="text-foreground text-sm font-normal">
                © {new Date().getFullYear()}
              </span>
              <span className="text-muted-foreground" aria-hidden="true">
                ·
              </span>
              <span className="text-muted-foreground text-xs">Software Development Engineer</span>
              <span className="text-muted-foreground" aria-hidden="true">
                ·
              </span>
              <span className="text-muted-foreground text-xs">Bengaluru, India</span>
            </div>
            <nav aria-label="Social connections">
              <SocialLinks />
            </nav>
          </div>
        </div>
      </footer>
    </div>
  )
}
