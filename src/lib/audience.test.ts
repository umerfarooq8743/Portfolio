import { afterEach, describe, expect, it, vi } from 'vitest'
import { Audience, AudienceHash, SectionId } from '../types/audience'
import { memoryStorage } from '../test/memoryStorage'
import {
  AUDIENCE_STORAGE_KEY,
  DEFAULT_AUDIENCE,
  audienceFromHash,
  browserStorage,
  hashForAudience,
  isAudience,
  otherAudience,
  readStoredAudience,
  resolveInitialAudience,
  sectionNumber,
  writeStoredAudience,
} from './audience'

describe('isAudience', () => {
  it.each([Audience.Client, Audience.Hiring])('accepts %s', (value) => {
    expect(isAudience(value)).toBe(true)
  })

  it.each([null, undefined, '', 'Client', 'HIRING', 'hire', 'clients', 0, {}])('rejects %j', (value) => {
    expect(isAudience(value)).toBe(false)
  })
})

describe('audienceFromHash', () => {
  it.each([
    ['#clients', Audience.Client],
    ['#companies', Audience.Hiring],
    ['#CLIENTS', Audience.Client],
    ['#Companies', Audience.Hiring],
  ])('reads %s', (hash, audience) => {
    expect(audienceFromHash(hash)).toBe(audience)
  })

  it.each(['', '#', '#work', '#work/manifest-erp', '#client', '#company', 'clients', '#clients/', ' #clients', '#companies?x'])(
    'ignores %j',
    (hash) => {
      expect(audienceFromHash(hash)).toBeNull()
    },
  )
})

describe('hashForAudience / otherAudience', () => {
  it('round-trips every audience through its hash', () => {
    for (const audience of Object.values(Audience)) expect(audienceFromHash(hashForAudience(audience))).toBe(audience)
  })

  it('uses the shareable fragments', () => {
    expect(hashForAudience(Audience.Client)).toBe(AudienceHash.Client)
    expect(hashForAudience(Audience.Hiring)).toBe('#companies')
  })

  it('flips between the two audiences', () => {
    expect(otherAudience(Audience.Client)).toBe(Audience.Hiring)
    expect(otherAudience(Audience.Hiring)).toBe(Audience.Client)
  })
})

describe('stored audience', () => {
  it('keeps the persisted key stable, so returning visitors keep their choice', () => {
    expect(AUDIENCE_STORAGE_KEY).toBe('uf-view')
  })

  it('reads a valid stored value', () => {
    expect(readStoredAudience(memoryStorage({ [AUDIENCE_STORAGE_KEY]: 'hiring' }))).toBe(Audience.Hiring)
  })

  it.each([
    ['nothing stored', {}],
    ['an unknown value', { [AUDIENCE_STORAGE_KEY]: 'hire' }],
    ['an empty value', { [AUDIENCE_STORAGE_KEY]: '' }],
  ])('returns null for %s', (_, initial) => {
    expect(readStoredAudience(memoryStorage(initial))).toBeNull()
  })

  it('returns null without storage or when reading throws', () => {
    expect(readStoredAudience(null)).toBeNull()
    expect(readStoredAudience(undefined)).toBeNull()
    const storage = memoryStorage({ [AUDIENCE_STORAGE_KEY]: 'client' })
    storage.breakIt()
    expect(readStoredAudience(storage)).toBeNull()
  })

  it('writes under the storage key and reports success', () => {
    const storage = memoryStorage()
    expect(writeStoredAudience(storage, Audience.Hiring)).toBe(true)
    expect(storage.data.get(AUDIENCE_STORAGE_KEY)).toBe('hiring')
    expect([...storage.data.keys()]).toEqual([AUDIENCE_STORAGE_KEY])
  })

  it('reports failure without storage or when writing throws', () => {
    expect(writeStoredAudience(null, Audience.Client)).toBe(false)
    const storage = memoryStorage()
    storage.breakIt()
    expect(writeStoredAudience(storage, Audience.Client)).toBe(false)
  })
})

describe('browserStorage', () => {
  afterEach(() => vi.restoreAllMocks())

  it('returns localStorage when it is available', () => {
    expect(browserStorage()).toBe(window.localStorage)
  })

  it('returns null when the browser refuses access', () => {
    vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
      throw new DOMException('denied', 'SecurityError')
    })
    expect(browserStorage()).toBeNull()
  })
})

describe('resolveInitialAudience', () => {
  it('asks on a first visit with no fragment', () => {
    expect(resolveInitialAudience('', null)).toEqual({ audience: DEFAULT_AUDIENCE, needsChoice: true })
    expect(resolveInitialAudience('#', null)).toEqual({ audience: DEFAULT_AUDIENCE, needsChoice: true })
  })

  it('opens a shared audience link straight away, over a remembered choice', () => {
    expect(resolveInitialAudience('#companies', null)).toEqual({ audience: Audience.Hiring, needsChoice: false })
    expect(resolveInitialAudience('#companies', Audience.Client)).toEqual({ audience: Audience.Hiring, needsChoice: false })
    expect(resolveInitialAudience('#clients', Audience.Hiring)).toEqual({ audience: Audience.Client, needsChoice: false })
  })

  it('reuses a remembered choice', () => {
    expect(resolveInitialAudience('', Audience.Hiring)).toEqual({ audience: Audience.Hiring, needsChoice: false })
    expect(resolveInitialAudience('#work/toolnest', Audience.Hiring)).toEqual({ audience: Audience.Hiring, needsChoice: false })
  })

  it('never blocks a deep link to content with the question', () => {
    expect(resolveInitialAudience('#work/manifest-erp', null)).toEqual({ audience: DEFAULT_AUDIENCE, needsChoice: false })
    expect(resolveInitialAudience('#contact', null)).toEqual({ audience: DEFAULT_AUDIENCE, needsChoice: false })
  })

  it('defaults to the project view', () => {
    expect(DEFAULT_AUDIENCE).toBe(Audience.Client)
  })
})

describe('sectionNumber', () => {
  const order = [SectionId.Services, SectionId.Work, SectionId.Contact]

  it('numbers from 01 in layout order', () => {
    expect(sectionNumber(order, SectionId.Services)).toBe('01')
    expect(sectionNumber(order, SectionId.Work)).toBe('02')
    expect(sectionNumber(order, SectionId.Contact)).toBe('03')
  })

  it('pads to two digits only', () => {
    const long = Array.from({ length: 12 }, (_, i) => i)
    expect(sectionNumber(long, 9)).toBe('10')
    expect(sectionNumber(long, 11)).toBe('12')
  })

  it('returns null for a section the layout leaves out', () => {
    expect(sectionNumber(order, SectionId.Engineering)).toBeNull()
    expect(sectionNumber([], SectionId.Work)).toBeNull()
  })
})
