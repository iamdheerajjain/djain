import { Button } from '@/components/ui/button'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Send } from 'lucide-react'
import { useContactForm } from './useContactForm'

export function ContactForm() {
  const { form, onSubmit, isSubmitting, cooldown } = useContactForm()
  const { register } = form

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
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

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Field>
          <FieldLabel htmlFor="contact-name">Name</FieldLabel>
          <Input id="contact-name" maxLength={100} placeholder="Your name" {...register('name')} />
        </Field>

        <Field>
          <FieldLabel htmlFor="contact-email">Email</FieldLabel>
          <Input
            id="contact-email"
            type="email"
            maxLength={254}
            placeholder="name@example.com"
            {...register('email')}
          />
        </Field>
      </div>

      <Field>
        <FieldLabel htmlFor="contact-subject">Subject</FieldLabel>
        <Input
          id="contact-subject"
          maxLength={150}
          placeholder="Brief message summary"
          {...register('subject')}
        />
      </Field>

      <Field>
        <FieldLabel htmlFor="contact-message">Message</FieldLabel>
        <Textarea
          id="contact-message"
          rows={8}
          maxLength={3000}
          placeholder="Detailed description of your inquiry or project scope"
          className="min-h-54 resize-y md:min-h-54"
          {...register('message')}
        />
      </Field>

      <footer className="pt-2">
        <Button type="submit" disabled={isSubmitting || cooldown > 0} className="w-full">
          <Send className="mr-2 size-4" aria-hidden="true" />
          <span>
            {isSubmitting
              ? 'Sending...'
              : cooldown > 0
                ? `Please wait ${cooldown}s...`
                : 'Send Message'}
          </span>
        </Button>
      </footer>
    </form>
  )
}
