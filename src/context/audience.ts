import { createContext } from 'react'
import type { Audience, AudienceConfig } from '../types/audience'
import { audiences } from '../data/audiences'
import { accentPalettes, type AccentPalette } from '../data/theme'
import { DEFAULT_AUDIENCE } from '../lib/audience'

export interface AudienceContextValue {
  audience: Audience
  /** Copy, navigation and section order for the current audience. */
  config: AudienceConfig
  /** Accent colours for drawings that can't read CSS variables. */
  palette: AccentPalette
  /** True until the visitor answers the welcome screen. */
  needsChoice: boolean
  /** Shows the given audience's view and remembers the choice. */
  choose: (audience: Audience) => void
}

/** Builds the value the provider shares; also the default outside a provider. */
export function audienceValue(audience: Audience, needsChoice: boolean, choose: (a: Audience) => void): AudienceContextValue {
  return { audience, config: audiences[audience], palette: accentPalettes[audience], needsChoice, choose }
}

/**
 * Components rendered on their own (tests, stories) get the default view and
 * a no-op `choose`, so none of them needs a provider to render.
 */
export const AudienceContext = createContext<AudienceContextValue>(audienceValue(DEFAULT_AUDIENCE, false, () => {}))
