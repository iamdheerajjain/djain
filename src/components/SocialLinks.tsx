import { Button } from '@/components/ui/button'
import { socials } from '@/data/socials'
import { useClipboard } from '@/hooks/useClipboard'
import type { Social } from '@/types/portfolio'
import { Check, Mail } from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa6'
import { SiGithub } from 'react-icons/si'

function getSocialIcon(platform: Social['platform']) {
  switch (platform) {
    case 'github':
      return <SiGithub className="mr-2 size-4" aria-hidden="true" />
    case 'linkedin':
      return <FaLinkedin className="mr-2 size-4" aria-hidden="true" />
    case 'email':
      return <Mail className="mr-2 size-4" aria-hidden="true" />
  }
}

export function SocialLinks() {
  const { copied, copy } = useClipboard()

  return (
    <ul className="flex list-none flex-wrap items-center gap-3 p-0">
      {socials.map((social) => {
        if (social.platform === 'email') {
          return (
            <li key={social.platform}>
              <Button
                variant="outline"
                className="hover:border-primary hover:bg-primary hover:text-primary-foreground dark:hover:border-primary dark:hover:bg-primary dark:hover:text-primary-foreground transition-colors"
                onClick={() => void copy(social.url, 'Email address')}
                aria-label="Copy email address to clipboard"
              >
                {copied ? (
                  <Check className="mr-2 size-4" aria-hidden="true" />
                ) : (
                  <Mail className="mr-2 size-4" aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : social.label}</span>
              </Button>
            </li>
          )
        }

        return (
          <li key={social.platform}>
            <Button
              variant="outline"
              asChild
              className="hover:border-primary hover:bg-primary hover:text-primary-foreground dark:hover:border-primary dark:hover:bg-primary dark:hover:text-primary-foreground transition-colors"
            >
              <a
                href={social.url}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${social.label} profile`}
              >
                {getSocialIcon(social.platform)}
                <span>{social.label}</span>
              </a>
            </Button>
          </li>
        )
      })}
    </ul>
  )
}
