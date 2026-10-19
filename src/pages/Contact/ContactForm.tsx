import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { Send } from 'lucide-react'
import { memo } from 'react'
import { useContactForm } from './useContactForm'

const ERROR_INPUT_CLASSES =
  'border-red-500/70 focus-visible:border-red-500 focus-visible:ring-red-500/25 dark:border-red-500/60'

const ERROR_MESSAGE_CLASSES = 'text-xs font-medium text-red-500 dark:text-red-400'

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
          {errors.name?.message ? (
            <FieldError id="contact-name-error" className={ERROR_MESSAGE_CLASSES}>
              {errors.name.message}
            </FieldError>
          ) : null}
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
          {errors.email?.message ? (
            <FieldError id="contact-email-error" className={ERROR_MESSAGE_CLASSES}>
              {errors.email.message}
            </FieldError>
          ) : null}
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
        {errors.subject?.message ? (
          <FieldError id="contact-subject-error" className={ERROR_MESSAGE_CLASSES}>
            {errors.subject.message}
          </FieldError>
        ) : null}
      </Field>

      <Field data-invalid={hasMessageError} className="w-full">
        <FieldLabel htmlFor="contact-message">Message</FieldLabel>
        <Textarea
          id="contact-message"
          rows={8}
          maxLength={3000}
          autoComplete="off"
          placeholder="Detailed description of your inquiry or project scope"
          className={cn('min-h-52 w-full resize-y', hasMessageError && ERROR_INPUT_CLASSES)}
          aria-invalid={hasMessageError}
          aria-describedby={hasMessageError ? 'contact-message-error' : undefined}
          {...register('message')}
        />
        {errors.message?.message ? (
          <FieldError id="contact-message-error" className={ERROR_MESSAGE_CLASSES}>
            {errors.message.message}
          </FieldError>
        ) : null}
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
