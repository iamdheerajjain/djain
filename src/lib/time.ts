export interface LocalTimeInfo {
  readonly time: string
  readonly timezone: string
  readonly utcOffset: string
  readonly isWorkingHours: boolean
  readonly statusText: string
}

/**
 * Calculates current time and working hours in Asia/Kolkata (IST).
 * Standard working hours: Monday–Friday, 09:00 to 18:00 IST.
 */
export function getLocalTimeInfo(date = new Date()): LocalTimeInfo {
  const timeFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })

  const hourFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    hourCycle: 'h23',
  })

  const dayFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
  })

  const hour = parseInt(hourFormatter.format(date), 10)
  const day = dayFormatter.format(date)

  const isWeekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(day)
  const isWorkingHours = isWeekday && hour >= 9 && hour < 18

  return {
    time: timeFormatter.format(date),
    timezone: 'IST',
    utcOffset: 'UTC+5:30',
    isWorkingHours,
    statusText: isWorkingHours ? 'Working hours' : 'Off-hours',
  }
}
