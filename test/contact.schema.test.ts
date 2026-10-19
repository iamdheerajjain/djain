import { describe, expect, it } from 'vitest'
import { contactSchema } from '@/pages/Contact/contact.schema'

describe('contactSchema', () => {
  it('validates filled form values successfully', () => {
    const validData = {
      name: 'Taylor Reed',
      email: 'taylor@example.com',
      subject: 'Architecture Consultation',
      message: 'We are planning a design system migration and would like your input.',
    }
    const result = contactSchema.safeParse(validData)
    expect(result.success).toBe(true)
  })

  it('accepts empty or partial inputs without validation errors', () => {
    const partialData = {
      name: '',
      email: 'any-string',
      subject: '',
      message: '',
    }
    const result = contactSchema.safeParse(partialData)
    expect(result.success).toBe(true)
  })

  it('rejects submissions if honeypot botField is filled', () => {
    const botData = {
      name: 'Botty McSpam',
      email: 'bot@spam.com',
      subject: 'Spam Subject',
      message: 'Buy now!',
      botField: 'http://spam-link.ru',
    }
    const result = contactSchema.safeParse(botData)
    expect(result.success).toBe(false)
  })

  it('rejects submissions that exceed character length limits', () => {
    const oversizedData = {
      name: 'A'.repeat(101),
      email: 'test@example.com',
      subject: 'Valid Subject',
      message: 'Valid Message',
    }
    const result = contactSchema.safeParse(oversizedData)
    expect(result.success).toBe(false)
  })
})
