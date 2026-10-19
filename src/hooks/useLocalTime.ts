import { useCallback, useEffect, useState } from 'react'
import { getLocalTimeInfo, type LocalTimeInfo } from '@/lib/time'

/**
 * Hook providing live local time in Asia/Kolkata (IST) and working hours status.
 * Updates periodically on the specified interval (defaults to 10 seconds),
 * automatically pausing when the tab is hidden to save CPU and battery.
 */
export function useLocalTime(intervalMs = 10000): LocalTimeInfo {
  const [localTime, setLocalTime] = useState<LocalTimeInfo>(() => getLocalTimeInfo())

  const updateTime = useCallback(() => {
    const next = getLocalTimeInfo()
    setLocalTime((prev) => {
      if (
        prev.time === next.time &&
        prev.isWorkingHours === next.isWorkingHours &&
        prev.statusText === next.statusText
      ) {
        return prev
      }
      return next
    })
  }, [])

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | null = null

    const startTimer = () => {
      timer ??= setInterval(updateTime, intervalMs)
    }

    const stopTimer = () => {
      if (timer !== null) {
        clearInterval(timer)
        timer = null
      }
    }

    const handleVisibilityChange = () => {
      if (typeof document !== 'undefined' && document.hidden) {
        stopTimer()
      } else {
        updateTime()
        startTimer()
      }
    }

    if (typeof document === 'undefined' || !document.hidden) {
      startTimer()
    }

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibilityChange)
    }

    return () => {
      stopTimer()
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibilityChange)
      }
    }
  }, [intervalMs, updateTime])

  return localTime
}
