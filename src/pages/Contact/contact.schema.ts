import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().max(100, 'Name must not exceed 100 characters'),
  email: z.string().max(254, 'Email must not exceed 254 characters'),
  subject: z.string().max(150, 'Subject must not exceed 150 characters'),
  message: z.string().max(3000, 'Message must not exceed 3000 characters'),
  botField: z.string().max(0, 'Spam detected').optional().or(z.literal('')),
})

export type ContactFormValues = z.infer<typeof contactSchema>
