import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { Audience } from '../types/audience'
import { AUDIENCE_STORAGE_KEY } from '../lib/audience'
import { gateOptions } from '../data/audiences'
import { profile } from '../data/profile'
import { AudienceProvider } from '../context/AudienceProvider'
import { memoryStorage } from '../test/memoryStorage'
import { WelcomeGate } from './WelcomeGate'

function setup(initial: Record<string, string> = {}) {
  const storage = memoryStorage(initial)
  render(
    <AudienceProvider storage={storage}>
      <WelcomeGate />
    </AudienceProvider>,
  )
  return storage
}

const gone = () => waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())

describe('WelcomeGate', () => {
  it('asks a first-time visitor what brought them here', () => {
    setup()
    const dialog = screen.getByRole('dialog', { name: /What brings you here\?/ })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(dialog).toHaveAccessibleDescription('Pick one, and I’ll show you what matters most to you.')
    expect(within(dialog).getByRole('img', { name: `Photo of ${profile.name}` })).toHaveAttribute('src', profile.avatar)
    for (const o of gateOptions) expect(within(dialog).getByRole('button', { name: new RegExp(o.title) })).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Just looking around' })).toBeInTheDocument()
  })

  it.each(gateOptions.map((o) => [o.title, o.audience] as const))(
    '“%s” opens and remembers its view',
    async (title, audience) => {
      const storage = setup()
      fireEvent.click(screen.getByRole('button', { name: new RegExp(title) }))
      await gone()
      expect(storage.data.get(AUDIENCE_STORAGE_KEY)).toBe(audience)
      expect(document.documentElement.dataset.audience).toBe(audience)
    },
  )

  it('“Just looking around” opens the project view', async () => {
    const storage = setup()
    fireEvent.click(screen.getByRole('button', { name: 'Just looking around' }))
    await gone()
    expect(storage.data.get(AUDIENCE_STORAGE_KEY)).toBe(Audience.Client)
  })

  it('Escape opens the project view', async () => {
    const storage = setup()
    fireEvent.keyDown(document, { key: 'Escape' })
    await gone()
    expect(storage.data.get(AUDIENCE_STORAGE_KEY)).toBe(Audience.Client)
  })

  it('does not ask a returning visitor', () => {
    setup({ [AUDIENCE_STORAGE_KEY]: 'hiring' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('locks page scroll while open and restores it after', async () => {
    document.body.style.overflow = 'scroll'
    setup()
    expect(document.body.style.overflow).toBe('hidden')
    fireEvent.keyDown(document, { key: 'Escape' })
    await gone()
    expect(document.body.style.overflow).toBe('scroll')
  })

  it('focuses the dialog, not an answer, and keeps Tab inside it', () => {
    setup()
    const dialog = screen.getByRole('dialog')
    expect(document.activeElement).toBe(dialog)

    const buttons = within(dialog).getAllByRole('button')
    buttons.at(-1)!.focus()
    fireEvent.keyDown(document, { key: 'Tab' })
    expect(document.activeElement).toBe(buttons[0])

    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true })
    expect(document.activeElement).toBe(buttons.at(-1))
  })

  it('ignores other keys', () => {
    setup()
    fireEvent.keyDown(document, { key: 'Enter' })
    fireEvent.keyDown(document, { key: 'a' })
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })
})
