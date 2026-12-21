/**
 * Shared types for the two audiences the portfolio speaks to.
 *
 * A visitor picks an audience on the welcome screen; every audience-aware
 * component reads its copy, navigation and section order from one
 * `AudienceConfig` (see `src/data/audiences.ts`).
 */

/** Who the visitor is. The string values are persisted and must stay stable. */
export enum Audience {
  /** Someone who needs a project, product or integration built. */
  Client = 'client',
  /** A company reviewing Umer for a role. */
  Hiring = 'hiring',
}

/** Every page section that can appear in an audience's layout. Values are the DOM ids. */
export enum SectionId {
  Work = 'work',
  Services = 'services',
  Engineering = 'engineering',
  Process = 'process',
  WhyMe = 'why-me',
  About = 'about',
  Experience = 'experience',
  Skills = 'skills',
  OpenSource = 'github',
  Contact = 'contact',
}

/** Shareable URL fragments that open a view directly (`/#clients`, `/#companies`). */
export enum AudienceHash {
  Client = '#clients',
  Hiring = '#companies',
}

export interface NavItem {
  id: SectionId
  label: string
}

export interface CallToAction {
  label: string
  href: string
  /** Marks a link to a file the browser should download (the CV). */
  download?: boolean
}

export interface StatItem {
  value: string
  label: string
}

export interface HeroCopy {
  /** Short badge text in the status pill, e.g. "Now". */
  badge: string
  /** Rest of the status pill. */
  status: string
  /** Headline before the accented phrase. */
  title: string
  /** Accented closing phrase of the headline. */
  accent: string
  lead: string
  /** Phrases of the lead shown brighter. Each must appear in `lead` exactly as written. */
  leadHighlights: string[]
  primary: CallToAction
  secondary: CallToAction
  stats: StatItem[]
}

export interface ContactCopy {
  title: string
  accent: string
  intro: string
  primaryLabel: string
  /** Subject line pre-filled in the email client. */
  subject: string
}

export interface AudienceConfig {
  id: Audience
  /** Label used on switches, e.g. "project view". */
  viewName: string
  nav: NavItem[]
  /** Sections in page order. Contact is always last. */
  sections: SectionId[]
  /** The pill-shaped call to action in the header. */
  navCta: CallToAction
  /** Optional quieter header action beside it (the CV for recruiters). */
  navSecondary?: CallToAction
  /** Availability line in the header. */
  availability: string
  hero: HeroCopy
  contact: ContactCopy
}

export interface GateOption {
  audience: Audience
  title: string
  body: string
  action: string
}

export interface Service {
  title: string
  body: string
  tags: string[]
}

export interface ProcessStep {
  title: string
  body: string
}

export interface Reason {
  title: string
  body: string
}
