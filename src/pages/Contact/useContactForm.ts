import * as React from 'react'
import { useForm, type UseFormReturn } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { contactSchema, type ContactFormValues } from './contact.schema'

export interface UseContactFormReturn {
  readonly form: UseFormReturn<ContactFormValues>
  readonly onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>
  readonly isSubmitting: boolean
  readonly cooldown: number
}

const SUBMISSION_COOLDOWN_SECONDS = 10

export function useContactForm(): UseContactFormReturn {
  const [cooldown, setCooldown] = React.useState<number>(0)

  React.useEffect(() => {
    if (cooldown <= 0) return
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [cooldown])

  const cooldownRef = React.useRef(cooldown)
  React.useEffect(() => {
    cooldownRef.current = cooldown
  }, [cooldown])

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      botField: '',
    },
    mode: 'onSubmit',
  })

  const onSubmit = React.useCallback(
    (e?: React.BaseSyntheticEvent) => {
      return form.handleSubmit((values: ContactFormValues) => {
        if (cooldownRef.current > 0) {
          toast.warning(`Please wait ${cooldownRef.current}s before submitting again.`)
          return
        }

        // Honeypot anti-spam check: bots fill hidden inputs
        if (values.botField && values.botField.trim().length > 0) {
          form.reset()
          setCooldown(SUBMISSION_COOLDOWN_SECONDS)
          toast.success('Opening email draft...')
          return
        }

        const cleanSubject = values.subject?.trim() || 'Portfolio Inquiry'
        const subject = encodeURIComponent(cleanSubject)
        const bodyParts: string[] = []
        if (values.name?.trim()) bodyParts.push(`Name: ${values.name.trim()}`)
        if (values.email?.trim()) bodyParts.push(`Email: ${values.email.trim()}`)
        if (values.message?.trim()) bodyParts.push(`\n${values.message.trim()}`)

        const body = encodeURIComponent(bodyParts.join('\n'))
        const composeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=djprakul2004@gmail.com&su=${subject}&body=${body}`

        window.open(composeUrl, '_blank', 'noopener,noreferrer')
        toast.success('Opening email draft...')
        form.reset()
        setCooldown(SUBMISSION_COOLDOWN_SECONDS)
      })(e)
    },
    [form],
  )

  return {
    form,
    onSubmit,
    isSubmitting: form.formState.isSubmitting,
    cooldown,
  }
}
