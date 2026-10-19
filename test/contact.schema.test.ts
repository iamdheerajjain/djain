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

  it('rejects submissions when name, email, subject, or message is empty with correct messages', () => {
    const emptyData = {
      name: '   ',
      email: '',
      subject: '   ',
      message: '   ',
    }
    const result = contactSchema.safeParse(emptyData)
    expect(result.success).toBe(false)
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors
      expect(fieldErrors.name).toContain('Name is required')
      expect(fieldErrors.email).toContain('Email is required')
      expect(fieldErrors.subject).toContain('Subject is required')
      expect(fieldErrors.message).toContain('Message is required')
    }
  })

  it('rejects submissions when email is formatted incorrectly', () => {
    const invalidEmailData = {
      name: 'Taylor Reed',
      email: 'not-an-email',
      subject: 'Hello',
      message: 'Testing message',
    }
    const result = contactSchema.safeParse(invalidEmailData)
    expect(result.success).toBe(false)
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors
      expect(fieldErrors.email).toContain('Please enter a valid email address')
    }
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
