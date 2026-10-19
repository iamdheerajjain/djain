import { describe, expect, it } from 'vitest'
import { getLocalTimeInfo } from '@/lib/time'

describe('getLocalTimeInfo', () => {
  it('returns valid local time properties for IST', () => {
    const info = getLocalTimeInfo(new Date('2026-10-17T12:00:00Z'))
    expect(info.timezone).toBe('IST')
    expect(info.utcOffset).toBe('UTC+5:30')
    expect(typeof info.time).toBe('string')
    expect(typeof info.isWorkingHours).toBe('boolean')
    expect(typeof info.statusText).toBe('string')
  })

  it('correctly flags working hours on a weekday at 14:00 IST', () => {
    // 2026-10-19 is a Monday. 08:30 UTC is 14:00 IST.
    const weekdayWorking = new Date('2026-10-19T08:30:00Z')
    const info = getLocalTimeInfo(weekdayWorking)
    expect(info.isWorkingHours).toBe(true)
    expect(info.statusText).toBe('Working hours')
  })

  it('correctly flags off-hours on a weekend', () => {
    // 2026-10-17 is a Saturday.
    const weekend = new Date('2026-10-17T10:00:00Z')
    const info = getLocalTimeInfo(weekend)
    expect(info.isWorkingHours).toBe(false)
    expect(info.statusText).toBe('Off-hours')
  })

  it('correctly flags off-hours late at night on a weekday', () => {
    // 2026-10-19 at 17:00 UTC is 22:30 IST.
    const weekdayNight = new Date('2026-10-19T17:00:00Z')
    const info = getLocalTimeInfo(weekdayNight)
    expect(info.isWorkingHours).toBe(false)
    expect(info.statusText).toBe('Off-hours')
  })
})
