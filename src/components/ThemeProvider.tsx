import * as React from 'react'

export type Theme = 'light' | 'dark' | 'system'

export interface ThemeContextValue {
  readonly theme: Theme
  readonly resolvedTheme: 'light' | 'dark'
  readonly setTheme: (theme: Theme) => void
}

const STORAGE_KEY = 'portfolio-theme'

export const ThemeContext = React.createContext<ThemeContextValue | undefined>(undefined)

export interface ThemeProviderProps {
  readonly children: React.ReactNode
  readonly defaultTheme?: Theme
  readonly storageKey?: string
}

function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') {
    return 'light'
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function subscribeSystemTheme(callback: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {
      /* no-op in non-browser environments */
    }
  }
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  mediaQuery.addEventListener('change', callback)
  return () => mediaQuery.removeEventListener('change', callback)
}

function getSystemThemeSnapshot(): 'light' | 'dark' {
  return getSystemTheme()
}

function getSystemThemeServerSnapshot(): 'light' | 'dark' {
  return 'light'
}

function disableTransitionsTemporarily(): () => void {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return () => {
      /* no-op in non-browser environments */
    }
  }

  const css = document.createElement('style')
  css.appendChild(
    document.createTextNode(
      '*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}',
    ),
  )
  document.head.appendChild(css)

  return () => {
    try {
      void window.getComputedStyle(document.body).opacity
    } catch {
      /* no-op */
    }

    const restore = () => {
      try {
        if (css.parentNode) {
          document.head.removeChild(css)
        }
      } catch {
        /* no-op */
      }
    }

    if (typeof requestAnimationFrame !== 'undefined') {
      requestAnimationFrame(restore)
    } else {
      setTimeout(restore, 0)
    }
  }
}

export function ThemeProvider({
  children,
  defaultTheme = 'system',
  storageKey = STORAGE_KEY,
}: ThemeProviderProps) {
  const [theme, setThemeState] = React.useState<Theme>(() => {
    if (typeof window === 'undefined') {
      return defaultTheme
    }
    try {
      const stored = localStorage.getItem(storageKey)
      if (stored === 'light' || stored === 'dark' || stored === 'system') {
        return stored
      }
    } catch {
      // Fallback if storage access is restricted
    }
    return defaultTheme
  })

  const systemTheme = React.useSyncExternalStore(
    subscribeSystemTheme,
    getSystemThemeSnapshot,
    getSystemThemeServerSnapshot,
  )

  const resolvedTheme = theme === 'system' ? systemTheme : theme

  React.useEffect(() => {
    const root = document.documentElement
    const restoreTransitions = disableTransitionsTemporarily()
    root.classList.remove('light', 'dark')
    root.classList.add(resolvedTheme)
    restoreTransitions()

    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      const background = getComputedStyle(root).getPropertyValue('--background').trim()
      if (background) {
        metaTheme.setAttribute('content', background)
      }
    }
  }, [resolvedTheme])

  const setTheme = React.useCallback(
    (newTheme: Theme) => {
      try {
        localStorage.setItem(storageKey, newTheme)
      } catch {
        // Fallback
      }
      setThemeState(newTheme)
    },
    [storageKey],
  )

  const value = React.useMemo(
    () => ({
      theme,
      resolvedTheme,
      setTheme,
    }),
    [theme, resolvedTheme, setTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
