import { describe, expect, it, vi } from 'vitest'
import { lockBodyScroll, mailtoHref, wrapFocus } from './dom'

const key = (k: string, shiftKey = false) => ({ key: k, shiftKey, preventDefault: vi.fn() })

function buttons(n: number) {
  const els = Array.from({ length: n }, (_, i) => {
    const b = document.createElement('button')
    b.textContent = `b${i}`
    document.body.append(b)
    return b
  })
  return { els, remove: () => els.forEach((b) => b.remove()) }
}

describe('wrapFocus', () => {
  it('ignores keys other than Tab', () => {
    const { els, remove } = buttons(2)
    const e = key('Enter')
    expect(wrapFocus(e, els, els[1])).toBe(false)
    expect(e.preventDefault).not.toHaveBeenCalled()
    remove()
  })

  it('does nothing without focusable elements', () => {
    const e = key('Tab')
    expect(wrapFocus(e, [], null)).toBe(false)
    expect(e.preventDefault).not.toHaveBeenCalled()
  })

  it('wraps Tab from the last element to the first', () => {
    const { els, remove } = buttons(3)
    els[2].focus()
    const e = key('Tab')
    expect(wrapFocus(e, els, document.activeElement)).toBe(true)
    expect(e.preventDefault).toHaveBeenCalledOnce()
    expect(document.activeElement).toBe(els[0])
    remove()
  })

  it('wraps Shift+Tab from the first element to the last', () => {
    const { els, remove } = buttons(3)
    els[0].focus()
    const e = key('Tab', true)
    expect(wrapFocus(e, els, document.activeElement)).toBe(true)
    expect(e.preventDefault).toHaveBeenCalledOnce()
    expect(document.activeElement).toBe(els[2])
    remove()
  })

  it('leaves Tab alone in the middle and at the far ends', () => {
    const { els, remove } = buttons(3)
    for (const [active, shift] of [
      [els[1], false],
      [els[1], true],
      [els[0], false],
      [els[2], true],
    ] as const) {
      const e = key('Tab', shift)
      expect(wrapFocus(e, els, active)).toBe(false)
      expect(e.preventDefault).not.toHaveBeenCalled()
    }
    remove()
  })

  it('keeps focus on a single element', () => {
    const { els, remove } = buttons(1)
    els[0].focus()
    expect(wrapFocus(key('Tab'), els, els[0])).toBe(true)
    expect(wrapFocus(key('Tab', true), els, els[0])).toBe(true)
    expect(document.activeElement).toBe(els[0])
    remove()
  })
})

describe('lockBodyScroll', () => {
  it('hides overflow and restores the previous value', () => {
    const body = document.createElement('div')
    body.style.overflow = 'auto'
    const restore = lockBodyScroll(body)
    expect(body.style.overflow).toBe('hidden')
    restore()
    expect(body.style.overflow).toBe('auto')
  })

  it('defaults to document.body and nests correctly', () => {
    const outer = lockBodyScroll()
    const inner = lockBodyScroll()
    expect(document.body.style.overflow).toBe('hidden')
    inner()
    expect(document.body.style.overflow).toBe('hidden')
    outer()
    expect(document.body.style.overflow).toBe('')
  })
})

describe('mailtoHref', () => {
  it('builds a bare link without a subject', () => {
    expect(mailtoHref('a@b.co')).toBe('mailto:a@b.co')
    expect(mailtoHref('a@b.co', '')).toBe('mailto:a@b.co')
    expect(mailtoHref('a@b.co', '   ')).toBe('mailto:a@b.co')
  })

  it('encodes the subject', () => {
    expect(mailtoHref('a@b.co', 'Project enquiry')).toBe('mailto:a@b.co?subject=Project%20enquiry')
    expect(mailtoHref('a@b.co', ' R&D: 20% off? ')).toBe('mailto:a@b.co?subject=R%26D%3A%2020%25%20off%3F')
  })
})
