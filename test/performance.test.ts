import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { queryClient } from '@/lib/queryClient'
import { prefetchRoute, usePrefetchRoute } from '@/hooks/usePrefetchRoute'
import { routeLoaders, type RouteKey } from '@/routes.config'
import fs from 'node:fs'
import path from 'node:path'

describe('Performance optimizations', () => {
  describe('QueryClient defaults', () => {
    it('enforces cached staleTime and disabled window focus refetching', () => {
      const defaultQueryOptions = queryClient.getDefaultOptions().queries
      expect(defaultQueryOptions?.staleTime).toBe(300_000)
      expect(defaultQueryOptions?.refetchOnWindowFocus).toBe(false)
      expect(defaultQueryOptions?.retry).toBe(1)
    })

    it('enforces 0 retries on mutations to avoid duplicate writes', () => {
      const defaultMutationOptions = queryClient.getDefaultOptions().mutations
      expect(defaultMutationOptions?.retry).toBe(0)
    })
  })

  describe('Route prefetching', () => {
    it('defines route loaders for all core pages', () => {
      const keys: RouteKey[] = [
        'about',
        'projects',
        'projectDetail',
        'experience',
        'contact',
        'notFound',
      ]
      for (const key of keys) {
        expect(typeof routeLoaders[key]).toBe('function')
      }
    })

    it('safely prefetches existing routes without throwing', () => {
      expect(() => prefetchRoute('about')).not.toThrow()
    })

    it('safely handles non-existent route keys without throwing', () => {
      expect(() => prefetchRoute('nonexistent')).not.toThrow()
    })

    it('returns onMouseEnter and onFocus handlers from usePrefetchRoute', () => {
      const { result } = renderHook(() => usePrefetchRoute('/projects'))
      expect(typeof result.current.onMouseEnter).toBe('function')
      expect(typeof result.current.onFocus).toBe('function')

      expect(() => result.current.onMouseEnter()).not.toThrow()
      expect(() => result.current.onFocus()).not.toThrow()
    })

    it('handles undefined route gracefully in usePrefetchRoute', () => {
      const { result } = renderHook(() => usePrefetchRoute(undefined))
      expect(() => result.current.onMouseEnter()).not.toThrow()
      expect(() => result.current.onFocus()).not.toThrow()
    })
  })

  describe('Theme anti-flash synchronization', () => {
    it('uses the matching portfolio-theme localStorage key in theme-init.js', () => {
      const scriptPath = path.resolve(process.cwd(), 'public/theme-init.js')
      const scriptContent = fs.readFileSync(scriptPath, 'utf-8')
      expect(scriptContent).toContain("STORAGE_KEY = 'portfolio-theme'")
      expect(scriptContent).toContain("document.documentElement.classList.add('dark')")
    })
  })

  describe('Core Web Vitals optimizations', () => {
    it('preloads the hero avatar image in index.html for faster LCP', () => {
      const indexPath = path.resolve(process.cwd(), 'index.html')
      const indexHtml = fs.readFileSync(indexPath, 'utf-8')
      expect(indexHtml).toContain('<link rel="preload" as="image" href="/avatar.webp"')
      expect(indexHtml).toContain('fetchpriority="high"')
    })

    it('defines and synchronizes theme-color meta tag for mobile browser chrome', () => {
      const indexPath = path.resolve(process.cwd(), 'index.html')
      const indexHtml = fs.readFileSync(indexPath, 'utf-8')
      expect(indexHtml).toContain('<meta name="theme-color"')

      const scriptPath = path.resolve(process.cwd(), 'public/theme-init.js')
      const scriptContent = fs.readFileSync(scriptPath, 'utf-8')
      expect(scriptContent).toContain("metaTheme.setAttribute('content'")
    })
  })

  describe('Vercel hosting configuration', () => {
    it('configures SPA rewrites and long-lived caching for hashed assets', () => {
      const vercelConfigPath = path.resolve(process.cwd(), 'vercel.json')
      const vercelJson = JSON.parse(fs.readFileSync(vercelConfigPath, 'utf-8')) as {
        rewrites: { source: string; destination: string }[]
        headers: { source: string; headers: { key: string; value: string }[] }[]
      }

      expect(vercelJson.rewrites).toEqual([{ source: '/(.*)', destination: '/index.html' }])

      const assetHeaderRule = vercelJson.headers.find((h) => h.source === '/assets/(.*)')
      expect(assetHeaderRule).toBeDefined()
      expect(assetHeaderRule?.headers.find((h) => h.key === 'Cache-Control')?.value).toBe(
        'public, max-age=31536000, immutable',
      )
    })
  })
})
