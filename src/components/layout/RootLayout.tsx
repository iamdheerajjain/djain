import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from '@/components/ui/navigation-menu'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { siteConfig } from '@/data/site'
import { ROUTES } from '@/data/routes'
import { SocialLinks } from '@/components/SocialLinks'
import { useTheme } from '@/hooks/useTheme'
import { Menu, Moon, Sun } from 'lucide-react'
import { prefetchRoute } from '@/hooks/usePrefetchRoute'
import { useCallback, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'

export default function RootLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { theme, resolvedTheme, setTheme } = useTheme()

  const toggleTheme = useCallback(() => {
    if (theme === 'system') {
      setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
    } else {
      setTheme(theme === 'dark' ? 'light' : 'dark')
    }
  }, [theme, resolvedTheme, setTheme])

  const isDarkMode = resolvedTheme === 'dark'

  return (
    <div className="bg-background text-foreground selection:bg-primary selection:text-primary-foreground flex min-h-screen flex-col font-sans">
      {/* Accessible skip link */}
      <a
        href="#main-content"
        className="focus:bg-background focus:text-foreground focus:ring-ring sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:px-4 focus:py-2 focus:ring-2 focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Top Header */}
      <header className="border-border bg-background/95 sticky top-0 z-40 w-full border-b">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
          <Link
            to={ROUTES.HOME}
            className="text-foreground focus-visible:ring-ring text-base font-semibold tracking-tight hover:opacity-85 focus-visible:ring-2 focus-visible:outline-none"
          >
            {siteConfig.name}
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary desktop navigation"
            className="hidden items-center gap-6 md:flex"
          >
            <NavigationMenu>
              <NavigationMenuList className="gap-1">
                {siteConfig.navItems.map((item) => (
                  <NavigationMenuItem key={item.href}>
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
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>

            {/* Theme Toggle Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
            >
              {isDarkMode ? (
                <Sun className="text-foreground size-4" aria-hidden="true" />
              ) : (
                <Moon className="text-foreground size-4" aria-hidden="true" />
              )}
              <span className="sr-only">Toggle theme</span>
            </Button>
          </nav>

          {/* Mobile Header Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
            >
              {isDarkMode ? (
                <Sun className="text-foreground size-4" aria-hidden="true" />
              ) : (
                <Moon className="text-foreground size-4" aria-hidden="true" />
              )}
              <span className="sr-only">Toggle theme</span>
            </Button>

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open mobile navigation menu">
                  <Menu className="text-foreground size-5" aria-hidden="true" />
                  <span className="sr-only">Open navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 sm:w-80">
                <SheetHeader>
                  <SheetTitle className="text-foreground text-left text-base font-semibold">
                    Navigation
                  </SheetTitle>
                </SheetHeader>
                <nav aria-label="Primary mobile navigation" className="mt-6 flex flex-col gap-2">
                  {siteConfig.navItems.map((item) => (
                    <NavLink
                      key={item.href}
                      to={item.href}
                      end={item.href === ROUTES.HOME}
                      onMouseEnter={() => prefetchRoute(item.href)}
                      onFocus={() => prefetchRoute(item.href)}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `hover:bg-muted flex h-11 items-center rounded-md px-3 text-base font-medium transition-colors ${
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
        className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 focus:outline-none md:px-8 md:py-11.5"
      >
        <div
          key={location.pathname}
          className="motion-safe:animate-in motion-safe:fade-in duration-200"
        >
          <Outlet />
        </div>
      </main>

      {/* Global Footer */}
      <footer className="border-border bg-background border-t">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-2">
            <span className="text-foreground text-sm font-normal">
              © {new Date().getFullYear()}
            </span>
            <span className="text-muted-foreground hidden sm:inline">·</span>
            <span className="text-muted-foreground hidden text-xs sm:inline">
              Software Development Engineer
            </span>
            <span className="text-muted-foreground hidden md:inline">·</span>
            <span className="text-muted-foreground hidden text-xs md:inline">Bengaluru, India</span>
          </div>

          <nav aria-label="Social connections">
            <SocialLinks />
          </nav>
        </div>
      </footer>
    </div>
  )
}
