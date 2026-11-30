import type { Social } from '@/types/portfolio'

export const socials: readonly Social[] = [
  {
    platform: 'resume',
    label: 'Resume',
    url: '/Dheeraj_Jain_Resume.pdf',
  },
  {
    platform: 'github',
    label: 'GitHub',
    url: 'https://github.com/iamdheerajjain',
  },
  {
    platform: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/iamdheerajjain/',
  },
  {
    platform: 'email',
    label: 'Email',
    url: 'djprakul2004@gmail.com',
  },
] as const
