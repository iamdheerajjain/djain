import { useCallback, useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'

export interface UseClipboardOptions {
  readonly timeout?: number
}

export interface UseClipboardReturn {
  readonly copied: boolean
  readonly copy: (text: string, label?: string) => Promise<boolean>
}

/**
 * Hook for copying text to the clipboard with Sonner toast feedback and temporary state.
 */
export function useClipboard(options: UseClipboardOptions = {}): UseClipboardReturn {
  const { timeout = 2000 } = options
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  const copy = useCallback(
    async (text: string, label?: string) => {
      try {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        toast.success(label ? `${label} copied to clipboard` : 'Copied to clipboard')

        if (timerRef.current) {
          clearTimeout(timerRef.current)
        }

        timerRef.current = setTimeout(() => {
          setCopied(false)
        }, timeout)

        return true
      } catch {
        toast.error('Failed to copy to clipboard')
        return false
      }
    },
    [timeout],
  )

  return { copied, copy }
}
