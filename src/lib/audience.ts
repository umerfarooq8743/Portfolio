import { Audience, AudienceHash } from '../types/audience'

/** localStorage key that remembers the visitor's choice between visits. */
export const AUDIENCE_STORAGE_KEY = 'uf-view'

/** The view shown behind the welcome screen and after "Just looking around". */
export const DEFAULT_AUDIENCE = Audience.Client

const byHash: Readonly<Record<string, Audience>> = {
  [AudienceHash.Client]: Audience.Client,
  [AudienceHash.Hiring]: Audience.Hiring,
}

const hashByAudience: Readonly<Record<Audience, AudienceHash>> = {
  [Audience.Client]: AudienceHash.Client,
  [Audience.Hiring]: AudienceHash.Hiring,
}

/** True for values that are a known audience. */
export function isAudience(value: unknown): value is Audience {
  return value === Audience.Client || value === Audience.Hiring
}

/** Reads `#clients` / `#companies`. Any other fragment (sections, `#work/<id>`) returns null. */
export function audienceFromHash(hash: string): Audience | null {
  return byHash[hash.toLowerCase()] ?? null
}

/** The shareable fragment for an audience. */
export function hashForAudience(audience: Audience): AudienceHash {
  return hashByAudience[audience]
}

/** The other audience, for the "switch view" control. */
export function otherAudience(audience: Audience): Audience {
  return audience === Audience.Client ? Audience.Hiring : Audience.Client
}

/** Minimal Storage surface, so tests and private-mode browsers can be handled the same way. */
export type AudienceStorage = Pick<Storage, 'getItem' | 'setItem'>

/** The browser's localStorage, or null where reading it throws (privacy modes, sandboxed frames). */
export function browserStorage(): AudienceStorage | null {
  try {
    // Throws where storage is blocked, and outside a browser where there is no window.
    return window.localStorage
  } catch {
    return null
  }
}

/** Returns the remembered audience, or null when nothing valid is stored or storage is unavailable. */
export function readStoredAudience(storage: AudienceStorage | null | undefined): Audience | null {
  try {
    // Stryker disable next-line OptionalChaining: equivalent — without it a missing storage throws into the catch below.
    const value = storage?.getItem(AUDIENCE_STORAGE_KEY)
    return isAudience(value) ? value : null
  } catch {
    return null
  }
}

/** Remembers the audience. Returns false when storage is unavailable (private mode, quota, disabled). */
export function writeStoredAudience(storage: AudienceStorage | null | undefined, audience: Audience): boolean {
  // Stryker disable next-line ConditionalExpression: equivalent — a missing storage would also land in the catch below.
  if (!storage) return false
  try {
    storage.setItem(AUDIENCE_STORAGE_KEY, audience)
    return true
  } catch {
    return false
  }
}

export interface InitialAudience {
  audience: Audience
  /** Whether to show the welcome screen. */
  needsChoice: boolean
}

/**
 * Decides the first view:
 * 1. `#clients` / `#companies` in the URL wins (links shared with clients or recruiters).
 * 2. Otherwise a remembered choice.
 * 3. A deep link to content (a section or a case study) opens straight away in the default view.
 * 4. A first visit with no fragment asks the visitor.
 */
export function resolveInitialAudience(hash: string, stored: Audience | null): InitialAudience {
  const fromHash = audienceFromHash(hash)
  if (fromHash) return { audience: fromHash, needsChoice: false }
  if (stored) return { audience: stored, needsChoice: false }
  const deepLink = hash.length > 1
  return { audience: DEFAULT_AUDIENCE, needsChoice: !deepLink }
}

/** Two-digit section number ("01") for a section's position in a layout, or null when absent. */
export function sectionNumber<T>(order: readonly T[], id: T): string | null {
  const index = order.indexOf(id)
  return index === -1 ? null : String(index + 1).padStart(2, '0')
}
