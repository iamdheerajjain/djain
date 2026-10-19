import * as React from 'react'
import { useForm, type UseFormReturn } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { contactSchema, type ContactFormValues } from './contact.schema'

export interface UseContactFormReturn {
  readonly form: UseFormReturn<ContactFormValues>
  readonly onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>
  readonly isSubmitting: boolean
}

const WEB3FORMS_URL = 'https://api.web3forms.com/submit' as const

const SUBMISSION_HEADERS = {
  'Content-Type': 'application/json',
  Accept: 'application/json',
} as const

const DEFAULT_FORM_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  botField: '',
}

const contactFormResolver = zodResolver(contactSchema)

const WEB3FORMS_ACCESS_KEY =
  (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim() ?? ''

export function useContactForm(): UseContactFormReturn {
  const form = useForm<ContactFormValues>({
    resolver: contactFormResolver,
    defaultValues: DEFAULT_FORM_VALUES,
    mode: 'onSubmit',
  })

  const onSubmit = React.useCallback(
    (e?: React.BaseSyntheticEvent) => {
      return form.handleSubmit(async (values: ContactFormValues) => {
        // Honeypot anti-spam check: bots fill hidden inputs
        if (values.botField && values.botField.trim().length > 0) {
          form.reset()
          toast.success('Thank you! Your message has been sent.')
          return
        }

        const cleanSubject = values.subject.trim()

        try {
          const response = await fetch(WEB3FORMS_URL, {
            method: 'POST',
            headers: SUBMISSION_HEADERS,
            body: JSON.stringify({
              access_key: WEB3FORMS_ACCESS_KEY,
              name: values.name.trim(),
              email: values.email.trim(),
              subject: cleanSubject,
              message: values.message.trim(),
              botcheck: values.botField ?? '',
            }),
          })

          const result = (await response.json()) as { success?: boolean; message?: string }
          if (result.success) {
            toast.success('Thank you! Your message has been sent successfully.')
            form.reset()
            return
          }
          toast.error(result.message ?? 'Failed to send message. Please try again.')
        } catch {
          toast.error('Failed to send message. Please check your connection and try again.')
        }
      })(e)
    },
    [form],
  )

  return {
    form,
    onSubmit,
    isSubmitting: form.formState.isSubmitting,
  }
}
