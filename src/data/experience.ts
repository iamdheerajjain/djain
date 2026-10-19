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
      'Full-stack software engineering across enterprise client engagements. Spearheaded feature development on the HPEFS platform and completed foundational engineering familiarization on the T-Mobile account.',
    recognition:
      'Accolade Award for end-to-end ownership and high-velocity delivery under critical deadlines',
    highlights: [
      'Engineered 5 enterprise modules from the ground up on HPEFS: Multi-Tier Quoting Engine, Role-Based User Management, Home Page, Dashboard and Saved Quotes page.',
      'Integrated 27+ backend REST APIs and 3 document print services end-to-end across quote generation, user management, and quoting flows.',
      'Authored automated unit and integration tests using Jest and React Testing Library (RTL); resolved 20+ UAT/SIT defects across all severities with live client walkthroughs.',
      'Proactively flagged design discrepancies and reported 5–10 pre-UAT bugs directly to QA, preventing downstream defect escapes.',
      'Supported team fulfillment by screening and scheduling 4 engineers who successfully onboarded to the project; maintained technical MOMs for SME/client discussions and kept sprint user story documentation up to date.',
    ],
    skills: [
      'React.js',
      'TypeScript',
      'Jest',
      'Agile Sprints',
      'React Testing Library',
      'REST APIs',
      'UAT & SIT',
      'SPIRA',
      'JIRA',
    ],
  },
] as const
