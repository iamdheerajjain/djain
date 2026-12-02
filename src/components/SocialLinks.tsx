import { memo, useCallback, type ComponentType } from 'react'
import { Button } from '@/components/ui/button'
import { socials } from '@/data/socials'
import { useClipboard } from '@/hooks/useClipboard'
import type { Social } from '@/types/portfolio'
import { Check, Download, Mail } from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa6'
import { SiGithub } from 'react-icons/si'

type SocialIconComponent = ComponentType<{
  className?: string
  'aria-hidden'?: boolean | 'true' | 'false'
}>

const SOCIAL_ICON_MAP: Readonly<Record<Social['platform'], SocialIconComponent>> = {
  github: SiGithub,
  linkedin: FaLinkedin,
  email: Mail,
  resume: Download,
}

const BUTTON_CLASSES =
  'hover:border-primary hover:bg-primary hover:text-primary-foreground dark:hover:border-primary dark:hover:bg-primary dark:hover:text-primary-foreground transition-colors'

const GRID_BUTTON_CLASSES = 'w-full min-h-[44px] justify-center'

function handleDownloadResume(url: string): void {
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', 'Dheeraj_Jain_Resume.pdf')
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

interface SocialLinksProps {
  /** When true, renders as a 2-column full-width grid (mobile footer) */
  grid?: boolean
  /** When provided, only renders socials whose platform is in this list */
  filter?: readonly ('resume' | 'github' | 'linkedin' | 'email')[]
}

export const SocialLinks = memo(function SocialLinks({ grid = false, filter }: SocialLinksProps) {
  const { copied, copy } = useClipboard()

  const handleCopyEmail = useCallback(
    (url: string) => {
      void copy(url, 'Email address')
    },
    [copy],
  )

  return (
    <ul
      className={
        grid
          ? 'grid list-none grid-cols-2 gap-2 p-0'
          : 'flex list-none flex-wrap items-center gap-3 p-0'
      }
    >
      {socials.map((social) => {
        if (filter !== undefined && !filter.includes(social.platform)) {
          return null
        }
        const Icon = SOCIAL_ICON_MAP[social.platform]

        if (social.platform === 'email') {
          return (
            <li key={social.platform} className={grid ? 'contents' : undefined}>
              <Button
                variant="outline"
                className={[BUTTON_CLASSES, grid ? GRID_BUTTON_CLASSES : ''].join(' ')}
                onClick={() => handleCopyEmail(social.url)}
                aria-label="Copy email address to clipboard"
              >
                {copied ? (
                  <Check className="mr-1 size-4" aria-hidden="true" />
                ) : (
                  <Mail className="mr-1 size-4" aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : social.label}</span>
              </Button>
            </li>
          )
        }

        if (social.platform === 'resume') {
          return (
            <li key={social.platform} className={grid ? 'contents' : undefined}>
              <Button
                variant="outline"
                className={[BUTTON_CLASSES, grid ? GRID_BUTTON_CLASSES : ''].join(' ')}
                onClick={() => handleDownloadResume(social.url)}
                aria-label="Download resume PDF"
              >
                <Icon className="mr-1 size-4" aria-hidden="true" />
                <span>{social.label}</span>
              </Button>
            </li>
          )
        }

        return (
          <li key={social.platform} className={grid ? 'contents' : undefined}>
            <Button
              variant="outline"
              asChild
              className={[BUTTON_CLASSES, grid ? GRID_BUTTON_CLASSES : ''].join(' ')}
            >
              <a
                href={social.url}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${social.label} profile`}
              >
                <Icon className="mr-1 size-4" aria-hidden="true" />
                <span>{social.label}</span>
              </a>
            </Button>
          </li>
        )
      })}
    </ul>
  )
})
