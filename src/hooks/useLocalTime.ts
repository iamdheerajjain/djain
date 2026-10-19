import { useEffect, useState } from 'react'
import { getLocalTimeInfo, type LocalTimeInfo } from '@/lib/time'

/**
 * Hook providing live local time in Asia/Kolkata (IST) and working hours status.
 * Updates periodically on the specified interval (defaults to 10 seconds).
 */
export function useLocalTime(intervalMs = 10000): LocalTimeInfo {
  const [localTime, setLocalTime] = useState<LocalTimeInfo>(() => getLocalTimeInfo())

  useEffect(() => {
    const timer = setInterval(() => {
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
    }, intervalMs)

    return () => clearInterval(timer)
  }, [intervalMs])

  return localTime
}
