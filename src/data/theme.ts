import { Audience } from '../types/audience'

/**
 * Accent colours per audience — the one place these hex values live in TypeScript.
 *
 * CSS reads the same values from `index.css` (`@theme` for the client view,
 * `:root[data-audience='hiring']` for the hiring view); `theme.test.ts` keeps the
 * two in step. SVG drawings that can't use CSS variables read them from here.
 */
export interface AccentPalette {
  /** Primary accent: CTAs, key highlights. */
  signal: string
  /** Accent used as text on the dark canvas. */
  signalSoft: string
  /** Deeper end of the accent gradient. */
  signalDeep: string
  /** Hover state of accent buttons. */
  signalHover: string
  /** Text placed on the accent. */
  signalInk: string
  /** Supporting accent (AI, quiet emphasis). */
  ice: string
}

export const accentPalettes: Readonly<Record<Audience, AccentPalette>> = {
  [Audience.Client]: {
    signal: '#ff7a45',
    signalSoft: '#ffb491',
    signalDeep: '#ff4f2a',
    signalHover: '#ff8f63',
    signalInk: '#1a0802',
    ice: '#a9c1ff',
  },
  [Audience.Hiring]: {
    signal: '#8fa3ff',
    signalSoft: '#bfcbff',
    signalDeep: '#6e7bff',
    signalHover: '#a5b5ff',
    signalInk: '#060a1f',
    ice: '#ffb491',
  },
}

/** CSS custom property behind each palette entry. */
export const paletteVariables: Readonly<Record<keyof AccentPalette, string>> = {
  signal: '--color-signal',
  signalSoft: '--color-signal-soft',
  signalDeep: '--color-signal-deep',
  signalHover: '--color-signal-hover',
  signalInk: '--color-signal-ink',
  ice: '--color-ice',
}
