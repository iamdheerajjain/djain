import { describe, expect, it } from 'vitest'
import { capitalizeFirst, formatDateRange, formatUrlDomain, truncateText } from '@/lib/format'

describe('format utils', () => {
  it('formats date ranges correctly', () => {
    expect(formatDateRange('2021', '2023')).toBe('2021 - 2023')
    expect(formatDateRange('2023', '')).toBe('2023')
    expect(formatDateRange('2023')).toBe('2023')
  })

  it('truncates text beyond max length with ellipsis', () => {
    expect(truncateText('Hello world', 5)).toBe('Hello...')
    expect(truncateText('Short', 10)).toBe('Short')
  })

  it('formats URL domains cleanly', () => {
    expect(formatUrlDomain('https://www.example.com/path')).toBe('example.com')
    expect(formatUrlDomain('https://github.com/project')).toBe('github.com')
    expect(formatUrlDomain('invalid-url')).toBe('invalid-url')
  })

  it('capitalizes the first letter of a string', () => {
    expect(capitalizeFirst('project')).toBe('Project')
    expect(capitalizeFirst('')).toBe('')
  })
})
