import { z } from 'zod'

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .max(100, 'Name must not exceed 100 characters'),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Please enter a valid email address')
    .max(254, 'Email must not exceed 254 characters'),
  subject: z
    .string()
    .trim()
    .min(1, 'Subject is required')
    .max(150, 'Subject must not exceed 150 characters'),
  message: z
    .string()
    .trim()
    .min(1, 'Message is required')
    .max(3000, 'Message must not exceed 3000 characters'),
  botField: z.string().max(0, 'Spam detected').optional().or(z.literal('')),
})

export type ContactFormValues = z.infer<typeof contactSchema>
