import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { Audience, SectionId } from './types/audience'
import { AUDIENCE_STORAGE_KEY } from './lib/audience'
import { audiences, navWithContact } from './data/audiences'
import { profile, projects } from './data/profile'
import App from './App'

/*
 * Smoke tests: the whole page in each view, the switches between them, and
 * the behaviour the site had before the redesign (deep links, nav, contact).
 */

const remember = (audience: Audience) => window.localStorage.setItem(AUDIENCE_STORAGE_KEY, audience)
const sectionIds = () => [...document.querySelectorAll('main > section[id]')].map((s) => s.id).filter((id) => id !== 'top')
const header = () => screen.getByRole('banner')

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
})
afterEach(() => vi.restoreAllMocks())

describe('App — first visit', () => {
  it('asks the welcome question and keeps the page behind it out of reach', () => {
    render(<App />)
    expect(screen.getByRole('dialog', { name: /What brings you here\?/ })).toBeInTheDocument()
    expect(document.getElementById('main')!.closest('[inert]')).not.toBeNull()
  })

  it('opens the hiring view after “I’m hiring for a role”', async () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /I’m hiring for a role/ }))
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(document.getElementById('main')!.closest('[inert]')).toBeNull()
    expect(sectionIds()).toEqual(audiences[Audience.Hiring].sections)
    expect(window.localStorage.getItem(AUDIENCE_STORAGE_KEY)).toBe(Audience.Hiring)
  })
})

describe.each(Object.values(Audience))('App — %s view', (audience) => {
  const config = audiences[audience]

  beforeEach(() => remember(audience))

  it('renders its sections in order, each exactly once', () => {
    render(<App />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(sectionIds()).toEqual(config.sections)
    expect(document.documentElement.dataset.audience).toBe(audience)
  })

  it('shows its own headline and stats', () => {
    render(<App />)
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1).toHaveTextContent(config.hero.title)
    expect(h1).toHaveTextContent(config.hero.accent)
    expect(h1).toHaveTextContent(profile.name)
    const proof = [...document.querySelectorAll<HTMLElement>('#top dl')].at(-1)!
    for (const s of config.hero.stats) expect(within(proof).getByText(s.label)).toBeInTheDocument()
  })

  it('has nav links that all land on a section of this page', () => {
    render(<App />)
    const nav = within(header()).getByRole('navigation', { name: 'Primary' })
    const sectionLinks = within(nav)
      .getAllByRole('link')
      .filter((a) => config.nav.some((n) => a.getAttribute('href') === `#${n.id}`))
    expect(sectionLinks.map((a) => a.textContent?.trim())).toEqual(config.nav.map((n) => n.label))
    for (const item of navWithContact(config)) expect(document.getElementById(item.id), item.id).not.toBeNull()
    for (const a of document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
      const target = a.getAttribute('href')!.slice(1)
      if (target && target !== 'main') expect(document.getElementById(target), `#${target}`).not.toBeNull()
    }
  })

  it('numbers the sections in the order this view shows them', () => {
    render(<App />)
    const number = (id: SectionId) => document.getElementById(id)!.querySelector('.label .text-signal-soft')?.textContent
    config.sections.forEach((id, i) => expect(number(id), id).toBe(String(i + 1).padStart(2, '0')))
  })

  it('pre-fills the email subject for this audience', () => {
    render(<App />)
    const link = within(document.getElementById(SectionId.Contact)!).getByRole('link', {
      name: new RegExp(config.contact.primaryLabel),
    })
    expect(link).toHaveAttribute('href', `mailto:${profile.email}?subject=${encodeURIComponent(config.contact.subject)}`)
  })

  it('still lists every project and opens a case study', async () => {
    render(<App />)
    for (const p of projects) expect(screen.getByRole('heading', { name: p.name })).toBeInTheDocument()
    fireEvent.click(screen.getAllByRole('button', { name: 'View case study: Manifest ERP' })[0])
    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByText('Live · all modules complete')).toBeInTheDocument()
  })
})

describe('App — differences between the views', () => {
  it('shows clients services, process and reasons, and no recruiter-only sections', () => {
    remember(Audience.Client)
    render(<App />)
    for (const name of ['What I build for you.', 'How we’ll work together.', 'Correct before clever.']) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }
    for (const id of [SectionId.Engineering, SectionId.Experience, SectionId.Skills, SectionId.OpenSource]) {
      expect(document.getElementById(id)).toBeNull()
    }
    expect(within(header()).getAllByRole('link', { name: /Book a call/ }).length).toBeGreaterThan(0)
    expect(within(header()).queryByRole('link', { name: /^CV/ })).toBeNull()
    expect(screen.getByRole('img', { name: /Illustrative order dashboard/ })).toBeInTheDocument()
  })

  it('shows recruiters engineering depth, experience, skills, GitHub and the CV', () => {
    remember(Audience.Hiring)
    render(<App />)
    for (const id of [SectionId.Engineering, SectionId.Experience, SectionId.Skills, SectionId.OpenSource]) {
      expect(document.getElementById(id)).not.toBeNull()
    }
    for (const id of [SectionId.Services, SectionId.Process, SectionId.WhyMe]) expect(document.getElementById(id)).toBeNull()
    expect(within(header()).getByRole('link', { name: /^CV/ })).toHaveAttribute('href', profile.cv)
    expect(screen.getByRole('img', { name: /Code card summarising Umer/ })).toBeInTheDocument()
  })

  it('switches views from the footer and remembers the switch', () => {
    remember(Audience.Client)
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Switch to the hiring view' }))
    expect(sectionIds()).toEqual(audiences[Audience.Hiring].sections)
    expect(window.localStorage.getItem(AUDIENCE_STORAGE_KEY)).toBe(Audience.Hiring)
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'instant' })

    fireEvent.click(screen.getByRole('button', { name: 'Switch to the project view' }))
    expect(sectionIds()).toEqual(audiences[Audience.Client].sections)
    expect(document.documentElement.dataset.audience).toBe(Audience.Client)
  })
})

describe('App — links people already share', () => {
  it('opens #companies straight into the hiring view', () => {
    window.location.hash = '#companies'
    render(<App />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(sectionIds()).toEqual(audiences[Audience.Hiring].sections)
  })

  it('opens #clients straight into the project view, even for a recruiter who visited before', () => {
    remember(Audience.Hiring)
    window.location.hash = '#clients'
    render(<App />)
    expect(sectionIds()).toEqual(audiences[Audience.Client].sections)
  })

  it('opens a #work/<id> case study directly, without the welcome question', async () => {
    window.location.hash = '#work/manifest-erp'
    render(<App />)
    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByRole('heading', { level: 2, name: 'Manifest ERP' })).toBeInTheDocument()
    expect(screen.queryByRole('dialog', { name: /What brings you here\?/ })).not.toBeInTheDocument()
  })

  it('still resolves the old Atlas Workspace link to Toolnest', async () => {
    window.location.hash = '#work/atlas-workspace'
    render(<App />)
    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByRole('heading', { level: 2, name: 'Toolnest' })).toBeInTheDocument()
  })
})
