export type Experience = {
  company: string
  role: string
  period: string
  /** short first-person line on what i actually do here */
  description: string
  /** the tech i use here, written like the projects' stack line. optional, fill in later */
  stack?: string
  /** square company logo shown next to the name, lives in public/logos */
  logo?: string
  /** letter shown in the square slot when there's no logo yet (e.g. "V") */
  mark?: string
}

export const EXPERIENCES: Experience[] = [
  {
    company: 'Deloitte',
    role: 'Junior Platform Engineer',
    period: 'Starting Sept 2026',
    logo: '/logos/deloitte.png',
    description:
      "I'm joining in September 2026, my first role out of university. I'll be on the platform engineering side, so infrastructure and the tooling teams build on. I'll write up what I actually work on once I've started.",
    // stack goes here once I know what I'm working with
  },
  {
    company: 'Independent',
    role: 'Automation freelancer',
    period: '2024 - 2025',
    mark: 'V',
    description:
      'Developed custom automation solutions for private clients. This included automations of lead response, lead acquisition, automated quotes and more.',
  },
]
