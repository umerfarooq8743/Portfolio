// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { Audience, SectionId } from '../types/audience'
import { parseCount } from '../lib/count'
import { audiences, gateOptions, liveProjectCount, navWithContact } from './audiences'
import { processSteps, reasons, services } from './client'
import { profile, projects, stats } from './profile'

const configs = Object.values(Audience).map((a) => [a, audiences[a]] as const)

describe('audience layouts', () => {
  it('has a config for every audience, keyed by its own id', () => {
    for (const [audience, config] of configs) expect(config.id).toBe(audience)
  })

  it.each(configs)('%s: lists each section once and ends with Contact', (_, config) => {
    expect(new Set(config.sections).size).toBe(config.sections.length)
    expect(config.sections.at(-1)).toBe(SectionId.Contact)
    expect(config.sections.filter((s) => s === SectionId.Contact)).toHaveLength(1)
  })

  it.each(configs)('%s: navigates only to sections on the page, in page order', (_, config) => {
    const ids = navWithContact(config).map((n) => n.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(config.sections).toContain(id)
    const positions = ids.map((id) => config.sections.indexOf(id))
    expect(positions).toEqual([...positions].sort((a, b) => a - b))
  })

  it.each(configs)('%s: header and hero actions point somewhere real', (_, config) => {
    const anchors = [config.navCta, config.navSecondary, config.hero.primary, config.hero.secondary].filter(Boolean)
    for (const cta of anchors) {
      expect(cta!.label.trim()).not.toBe('')
      if (cta!.href.startsWith('#')) expect(config.sections).toContain(cta!.href.slice(1))
      else expect(cta!.href).toBe(profile.cv)
      if (cta!.download) expect(cta!.href).toBe(profile.cv)
    }
  })

  it('uses every section somewhere, and Work, About and Contact in both views', () => {
    const used = new Set(configs.flatMap(([, c]) => c.sections))
    expect([...used].sort()).toEqual(Object.values(SectionId).sort())
    for (const shared of [SectionId.Work, SectionId.About, SectionId.Contact]) {
      for (const [, config] of configs) expect(config.sections).toContain(shared)
    }
  })

  it('keeps the hiring view identical to the original page order', () => {
    expect(audiences[Audience.Hiring].sections).toEqual([
      SectionId.Work,
      SectionId.Engineering,
      SectionId.About,
      SectionId.Experience,
      SectionId.Skills,
      SectionId.OpenSource,
      SectionId.Contact,
    ])
    expect(audiences[Audience.Hiring].hero.stats).toBe(stats)
  })

  it('gives recruiters the CV and clients a call to book', () => {
    expect(audiences[Audience.Hiring].navSecondary).toMatchObject({ href: profile.cv, download: true })
    expect(audiences[Audience.Client].navSecondary).toBeUndefined()
    expect(audiences[Audience.Client].navCta.href).toBe(`#${SectionId.Contact}`)
  })
})

describe('hero and contact copy', () => {
  it.each(configs)('%s: highlights only phrases that appear in the lead', (_, { hero }) => {
    expect(hero.leadHighlights.length).toBeGreaterThan(0)
    for (const phrase of hero.leadHighlights) expect(hero.lead).toContain(phrase)
  })

  it.each(configs)('%s: shows four distinct, countable stats', (_, { hero }) => {
    expect(hero.stats).toHaveLength(4)
    expect(new Set(hero.stats.map((s) => s.label)).size).toBe(4)
    for (const s of hero.stats) if (/^\d/.test(s.value)) expect(parseCount(s.value), s.value).not.toBeNull()
  })

  it('counts client stats from the project data, not by hand', () => {
    const values = Object.fromEntries(audiences[Audience.Client].hero.stats.map((s) => [s.label, s.value]))
    expect(values['Products & platforms built']).toBe(String(projects.length))
    expect(values['Live products you can open today']).toBe(String(liveProjectCount))
  })

  it('agrees with the work section that six products are live', () => {
    expect(liveProjectCount).toBe(6)
  })

  it.each(configs)('%s: has complete contact copy with an email subject', (_, { contact, viewName, availability }) => {
    for (const text of [
      contact.title,
      contact.accent,
      contact.intro,
      contact.primaryLabel,
      contact.subject,
      viewName,
      availability,
    ]) {
      expect(text.trim()).not.toBe('')
    }
  })

  it('names each view differently', () => {
    expect(audiences[Audience.Client].viewName).not.toBe(audiences[Audience.Hiring].viewName)
  })
})

describe('welcome screen', () => {
  it('offers each audience exactly once', () => {
    expect(gateOptions.map((o) => o.audience).sort()).toEqual(Object.values(Audience).sort())
    for (const o of gateOptions) for (const text of [o.title, o.body, o.action]) expect(text.trim()).not.toBe('')
  })
})

describe('client content', () => {
  it('has four services, four steps and four reasons, each complete', () => {
    for (const list of [services, processSteps, reasons]) {
      expect(list).toHaveLength(4)
      expect(new Set(list.map((i) => i.title)).size).toBe(4)
      for (const item of list) expect(item.body.length).toBeGreaterThan(40)
    }
    for (const s of services) {
      expect(s.tags.length).toBeGreaterThanOrEqual(3)
      expect(new Set(s.tags).size).toBe(s.tags.length)
    }
  })

  it('only claims what the projects back up', () => {
    // "112 tests" in Why me comes from Manifest ERP's own highlights.
    const manifest = projects.find((p) => p.id === 'manifest-erp')!
    expect(reasons.some((r) => r.body.includes('112 tests'))).toBe(true)
    expect(manifest.highlights.some((h) => h.includes('112 tests'))).toBe(true)
  })
})

describe('Manifest ERP', () => {
  const manifest = projects.find((p) => p.id === 'manifest-erp')!

  it('is marked live with every module complete', () => {
    expect(manifest.status).toBe('Live · all modules complete')
    expect(manifest.summary).toContain('every module is now complete and live')
    expect(manifest.caseStudy.note).toContain('every module complete')
  })

  it('no longer says it is in active development anywhere', () => {
    expect(JSON.stringify(manifest)).not.toMatch(/active development/i)
  })
})

describe('photos', () => {
  const publicFiles = Object.keys(import.meta.glob('../../public/*.jpg')).map((f) => f.replace('../../public', ''))

  it.each([profile.photo, profile.avatar, profile.portrait])('%s exists in public/', (src) => {
    expect(publicFiles).toContain(src)
  })
})
