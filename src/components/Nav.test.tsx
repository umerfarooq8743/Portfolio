import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { Audience } from '../types/audience'
import { AUDIENCE_STORAGE_KEY } from '../lib/audience'
import { audiences, navWithContact } from '../data/audiences'
import { AudienceProvider } from '../context/AudienceProvider'
import { memoryStorage } from '../test/memoryStorage'
import { Nav } from './Nav'

function renderNav(audience: Audience) {
  render(
    <AudienceProvider storage={memoryStorage({ [AUDIENCE_STORAGE_KEY]: audience })}>
      <Nav />
    </AudienceProvider>,
  )
}

describe.each(Object.values(Audience))('Nav — %s view', (audience) => {
  const config = audiences[audience]

  it('shows the availability line and the header action for this view', () => {
    renderNav(audience)
    expect(screen.getByText(config.availability)).toBeInTheDocument()
    const cta = screen.getAllByRole('link', { name: new RegExp(config.navCta.label) })[0]
    expect(cta).toHaveAttribute('href', config.navCta.href)
  })

  it('lists this view’s sections, numbered, in the mobile menu and closes on Escape', () => {
    renderNav(audience)
    const toggle = screen.getByRole('button', { name: 'Open menu' })
    fireEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(document.body.style.overflow).toBe('hidden')

    const menu = document.getElementById('mobile-menu')!
    const items = navWithContact(config)
    items.forEach((item, i) => {
      const link = within(menu).getByRole('link', { name: new RegExp(item.label) })
      expect(link).toHaveAttribute('href', `#${item.id}`)
      expect(link).toHaveTextContent(String(i + 1).padStart(2, '0'))
    })

    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false')
    expect(document.body.style.overflow).toBe('')
  })

  it('keeps Tab inside the open mobile menu', () => {
    renderNav(audience)
    const toggle = screen.getByRole('button', { name: 'Open menu' })
    fireEvent.click(toggle)
    const links = within(document.getElementById('mobile-menu')!).getAllByRole('link')
    links.at(-1)!.focus()
    fireEvent.keyDown(document, { key: 'Tab' })
    expect(document.activeElement).toBe(toggle)
  })
})
