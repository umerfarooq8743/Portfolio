/** Small DOM helpers shared by every overlay (welcome screen, mobile menu, case study). */

/** Elements an overlay keeps keyboard focus within. */
export const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

type TabKey = Pick<KeyboardEvent, 'key' | 'shiftKey' | 'preventDefault'>

/**
 * Keeps Tab and Shift+Tab inside `focusables`, wrapping at both ends.
 * Returns true when it moved focus itself.
 */
export function wrapFocus(e: TabKey, focusables: readonly HTMLElement[], active: Element | null): boolean {
  if (e.key !== 'Tab') return false
  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  if (e.shiftKey && active === first) {
    e.preventDefault()
    last.focus()
    return true
  }
  if (!e.shiftKey && active === last) {
    e.preventDefault()
    first.focus()
    return true
  }
  return false
}

/** Stops the page behind an overlay from scrolling. Returns a function that restores the previous value. */
export function lockBodyScroll(body: HTMLElement = document.body): () => void {
  const previous = body.style.overflow
  body.style.overflow = 'hidden'
  return () => {
    body.style.overflow = previous
  }
}

/** A `mailto:` link, with an optional pre-filled subject. */
export function mailtoHref(email: string, subject?: string): string {
  const trimmed = subject?.trim()
  return trimmed ? `mailto:${email}?subject=${encodeURIComponent(trimmed)}` : `mailto:${email}`
}
