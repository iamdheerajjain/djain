import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { AlertCircle, Send } from 'lucide-react'
import { memo } from 'react'
import { useContactForm } from './useContactForm'

const ERROR_INPUT_CLASSES =
  'border-destructive focus-visible:border-destructive focus-visible:ring-destructive/25 dark:border-destructive'

const ERROR_MESSAGE_CLASSES = 'flex items-center gap-1.5 text-xs font-medium text-destructive'

function ContactFieldError({ id, message }: { readonly id: string; readonly message?: string }) {
  if (!message) {
    return null
  }
  return (
    <FieldError id={id} className={ERROR_MESSAGE_CLASSES}>
      <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </FieldError>
  )
}

export const ContactForm = memo(function ContactForm() {
  const { form, onSubmit, isSubmitting } = useContactForm()
  const {
    register,
    formState: { errors },
  } = form

  const hasNameError = Boolean(errors.name)
  const hasEmailError = Boolean(errors.email)
  const hasSubjectError = Boolean(errors.subject)
  const hasMessageError = Boolean(errors.message)

  return (
    <form onSubmit={onSubmit} className="flex w-full flex-col gap-6" noValidate autoComplete="off">
      {/* Honeypot field for bot spam deterrence */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0" aria-hidden="true">
        <label htmlFor="contact-bot-field">Do not fill this field</label>
        <input
          id="contact-bot-field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('botField')}
        />
      </div>

      <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2">
        <Field data-invalid={hasNameError}>
          <FieldLabel htmlFor="contact-name">Name</FieldLabel>
          <Input
            id="contact-name"
            maxLength={100}
            autoComplete="off"
            placeholder="Your name"
            aria-invalid={hasNameError}
            aria-describedby={hasNameError ? 'contact-name-error' : undefined}
            className={cn(hasNameError && ERROR_INPUT_CLASSES)}
            {...register('name')}
          />
          <ContactFieldError id="contact-name-error" message={errors.name?.message} />
        </Field>

        <Field data-invalid={hasEmailError}>
          <FieldLabel htmlFor="contact-email">Email</FieldLabel>
          <Input
            id="contact-email"
            type="email"
            maxLength={254}
            autoComplete="off"
            placeholder="name@example.com"
            aria-invalid={hasEmailError}
            aria-describedby={hasEmailError ? 'contact-email-error' : undefined}
            className={cn(hasEmailError && ERROR_INPUT_CLASSES)}
            {...register('email')}
          />
          <ContactFieldError id="contact-email-error" message={errors.email?.message} />
        </Field>
      </div>

      <Field data-invalid={hasSubjectError}>
        <FieldLabel htmlFor="contact-subject">Subject</FieldLabel>
        <Input
          id="contact-subject"
          maxLength={150}
          autoComplete="off"
          placeholder="Brief message summary"
          aria-invalid={hasSubjectError}
          aria-describedby={hasSubjectError ? 'contact-subject-error' : undefined}
          className={cn(hasSubjectError && ERROR_INPUT_CLASSES)}
          {...register('subject')}
        />
        <ContactFieldError id="contact-subject-error" message={errors.subject?.message} />
      </Field>

      <Field data-invalid={hasMessageError} className="w-full">
        <FieldLabel htmlFor="contact-message">Message</FieldLabel>
        <Textarea
          id="contact-message"
          rows={8}
          maxLength={3000}
          autoComplete="off"
          placeholder="Detailed description of your inquiry or project scope"
          className={cn(
            'max-h-52 min-h-52 w-full resize-y overflow-y-auto',
            hasMessageError && ERROR_INPUT_CLASSES,
          )}
          aria-invalid={hasMessageError}
          aria-describedby={hasMessageError ? 'contact-message-error' : undefined}
          {...register('message')}
        />
        <ContactFieldError id="contact-message-error" message={errors.message?.message} />
      </Field>

      <footer className="pt-2">
        <Button type="submit" disabled={isSubmitting} className="w-full">
          <Send className="mr-2 size-4" aria-hidden="true" />
          <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
        </Button>
      </footer>
    </form>
  )
})
