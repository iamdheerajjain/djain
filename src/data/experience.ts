import type { Experience } from '@/types/portfolio'

export const experience: readonly Experience[] = [
  {
    id: 'exp-mphasis',
    role: 'Intern - SDE',
    company: 'Mphasis',
    client: 'HPEFS - PCT & T-Mobile',
    location: 'Bengaluru, Karnataka, India',
    period: 'December 2025 - Present',
    description:
      'Full-stack software engineering across enterprise client engagements. Spearheaded feature development on the HPEFS - PCT platform and completed foundational engineering familiarization on the T-Mobile account.',
    recognition: 'Accolade Award for outstanding ownership and delivery excellence',
    highlights: [
      'Engineered 5 enterprise modules from the ground up on HPEFS - PCT: Quick Quotes, Detail Quote, User Maintenance, Saved Quick Quotes, and Home module, managing iterative Figma design revisions.',
      'Integrated 27+ backend REST APIs and 3 document print services end-to-end across quote generation, user maintenance, and repayment flows.',
      'Authored automated unit and integration tests using Jest and React Testing Library (RTL); resolved 20+ UAT/SIT defects across all severities with live client walkthroughs.',
      'Proactively flagged design discrepancies and reported 5–10 pre-UAT bugs directly to QA, preventing downstream defect escapes.',
      'Supported team fulfillment by screening and scheduling 4 engineers who successfully onboarded to the project; maintained technical MOMs and sprint documentation.',
    ],
    skills: [
      'React.js',
      'TypeScript',
      'React Testing Library',
      'REST APIs',
      'UAT & SIT',
      'Agile Sprints',
      'Jest',
    ],
  },
] as const
