import { Audience, SectionId, type AudienceConfig, type GateOption, type NavItem } from '../types/audience'
import { profile, projects, stats } from './profile'

/*
 * What each audience sees: navigation, section order, header actions, hero
 * and contact copy. Components never branch on the audience for content —
 * they read it from here.
 */

const contactNav: NavItem = { id: SectionId.Contact, label: 'Contact' }

/** Featured builds with a public link someone can open today. */
export const liveProjectCount = projects.filter((p) => p.tier !== 'index' && p.links.length > 0).length

const client: AudienceConfig = {
  id: Audience.Client,
  viewName: 'project view',
  nav: [
    { id: SectionId.Services, label: 'Services' },
    { id: SectionId.Work, label: 'Work' },
    { id: SectionId.Process, label: 'Process' },
    { id: SectionId.About, label: 'About' },
  ],
  sections: [SectionId.Services, SectionId.Work, SectionId.Process, SectionId.WhyMe, SectionId.About, SectionId.Contact],
  navCta: { label: 'Book a call', href: `#${SectionId.Contact}` },
  availability: 'Open for new projects',
  hero: {
    badge: 'Now',
    status: 'Building AI agents for WinqoHub',
    title: 'I build the software your business',
    accent: 'runs on.',
    lead: 'Order management, ERPs, integrations and AI features — engineered end to end, from database to UI, for businesses that have outgrown spreadsheets and courier portals.',
    leadHighlights: ['Order management, ERPs, integrations and AI features', 'from database to UI'],
    primary: { label: 'Book a 20-min call', href: `#${SectionId.Contact}` },
    secondary: { label: 'See selected work', href: `#${SectionId.Work}` },
    stats: [
      { value: '4+', label: 'Years shipping production software' },
      { value: '20+', label: 'Courier integrations behind one API' },
      { value: String(projects.length), label: 'Products & platforms built' },
      { value: String(liveProjectCount), label: 'Live products you can open today' },
    ],
  },
  contact: {
    title: 'Running your business on spreadsheets and',
    accent: 'five different portals?',
    intro:
      'Let’s turn it into one system your team can rely on. Tell me what’s slowing you down — email is the fastest way to reach me, and I’ll reply to set up a 20-minute call.',
    primaryLabel: 'Email me about a project',
    subject: 'Project enquiry',
  },
}

const hiring: AudienceConfig = {
  id: Audience.Hiring,
  viewName: 'hiring view',
  nav: [
    { id: SectionId.Work, label: 'Work' },
    { id: SectionId.Engineering, label: 'Engineering' },
    { id: SectionId.About, label: 'About' },
    { id: SectionId.Experience, label: 'Experience' },
    { id: SectionId.Skills, label: 'Skills' },
  ],
  sections: [
    SectionId.Work,
    SectionId.Engineering,
    SectionId.About,
    SectionId.Experience,
    SectionId.Skills,
    SectionId.OpenSource,
    SectionId.Contact,
  ],
  navCta: { label: 'Let’s talk', href: `#${SectionId.Contact}` },
  navSecondary: { label: 'CV', href: profile.cv, download: true },
  availability: 'Open to roles',
  hero: {
    badge: 'Open',
    status: 'Full-stack & AI-integration roles · on-site, hybrid or remote',
    title: 'Full-stack engineer who ships',
    accent: 'production SaaS.',
    lead: 'I build full-stack platforms that keep orders moving, stock accurate and teams in control — on Angular, Node.js, Express and MongoDB. From 20+ courier integrations and multi-channel order sync to AI agents on the OpenAI API.',
    leadHighlights: ['Angular, Node.js, Express and MongoDB', '20+ courier integrations', 'AI agents'],
    primary: { label: 'See selected work', href: `#${SectionId.Work}` },
    secondary: { label: 'Download CV', href: profile.cv, download: true },
    stats,
  },
  contact: {
    title: 'Building something that has to',
    accent: 'just work?',
    intro:
      'Whether it’s a role, a product or an integration problem, I’d like to hear about it. Open to full-stack and AI-integration roles — on-site in Karachi, hybrid or remote.',
    primaryLabel: 'Send email',
    subject: 'Role opportunity',
  },
}

export const audiences: Readonly<Record<Audience, AudienceConfig>> = {
  [Audience.Client]: client,
  [Audience.Hiring]: hiring,
}

/** Header and footer links for an audience, ending with Contact. */
export const navWithContact = (config: AudienceConfig): NavItem[] => [...config.nav, contactNav]

/** Choices on the welcome screen, in display order. */
export const gateOptions: GateOption[] = [
  {
    audience: Audience.Client,
    title: 'I need something built',
    body: 'A project, product or integration — see services, case studies and how we’d work together.',
    action: 'Show me the work',
  },
  {
    audience: Audience.Hiring,
    title: 'I’m hiring for a role',
    body: 'A full-time or contract position — see experience, skills, engineering depth and my CV.',
    action: 'Show me the experience',
  },
]
