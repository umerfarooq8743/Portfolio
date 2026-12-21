import { describe, expect, it } from 'vitest'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { Audience } from '../types/audience'
import { AUDIENCE_STORAGE_KEY } from '../lib/audience'
import { accentPalettes } from '../data/theme'
import { audiences } from '../data/audiences'
import { useAudience } from '../hooks/useAudience'
import { memoryStorage } from '../test/memoryStorage'
import { AudienceProvider } from './AudienceProvider'

function Probe() {
  const { audience, config, palette, needsChoice, choose } = useAudience()
  return (
    <div>
      <p data-testid="audience">{audience}</p>
      <p data-testid="needs">{String(needsChoice)}</p>
      <p data-testid="view">{config.viewName}</p>
      <p data-testid="signal">{palette.signal}</p>
      <button onClick={() => choose(Audience.Hiring)}>hiring</button>
      <button onClick={() => choose(Audience.Client)}>client</button>
    </div>
  )
}

const text = (id: string) => screen.getByTestId(id).textContent
const root = () => document.documentElement

describe('AudienceProvider', () => {
  it('asks on a first visit and shows the project view behind the question', () => {
    render(
      <AudienceProvider storage={memoryStorage()}>
        <Probe />
      </AudienceProvider>,
    )
    expect(text('audience')).toBe(Audience.Client)
    expect(text('needs')).toBe('true')
    expect(root().dataset.audience).toBe(Audience.Client)
  })

  it('reuses a remembered choice without asking', () => {
    render(
      <AudienceProvider storage={memoryStorage({ [AUDIENCE_STORAGE_KEY]: 'hiring' })}>
        <Probe />
      </AudienceProvider>,
    )
    expect(text('audience')).toBe(Audience.Hiring)
    expect(text('needs')).toBe('false')
    expect(text('view')).toBe(audiences[Audience.Hiring].viewName)
    expect(text('signal')).toBe(accentPalettes[Audience.Hiring].signal)
    expect(root().dataset.audience).toBe(Audience.Hiring)
  })

  it('asks again when the stored value is not a known audience', () => {
    render(
      <AudienceProvider storage={memoryStorage({ [AUDIENCE_STORAGE_KEY]: 'recruiter' })}>
        <Probe />
      </AudienceProvider>,
    )
    expect(text('needs')).toBe('true')
  })

  it('lets a shared #companies link win over a remembered choice', () => {
    window.location.hash = '#companies'
    render(
      <AudienceProvider storage={memoryStorage({ [AUDIENCE_STORAGE_KEY]: 'client' })}>
        <Probe />
      </AudienceProvider>,
    )
    expect(text('audience')).toBe(Audience.Hiring)
    expect(text('needs')).toBe('false')
  })

  it('remembers a choice and updates the root theme', () => {
    const storage = memoryStorage()
    render(
      <AudienceProvider storage={storage}>
        <Probe />
      </AudienceProvider>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'hiring' }))
    expect(text('audience')).toBe(Audience.Hiring)
    expect(text('needs')).toBe('false')
    expect(storage.data.get(AUDIENCE_STORAGE_KEY)).toBe('hiring')
    expect(root().dataset.audience).toBe(Audience.Hiring)
  })

  it('keeps a #clients / #companies link in step with the view, but leaves other fragments alone', () => {
    window.location.hash = '#clients'
    render(
      <AudienceProvider storage={memoryStorage()}>
        <Probe />
      </AudienceProvider>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'hiring' }))
    expect(window.location.hash).toBe('#companies')

    window.location.hash = '#work'
    fireEvent.click(screen.getByRole('button', { name: 'client' }))
    expect(window.location.hash).toBe('#work')
  })

  it('switches when the visitor follows a #clients or #companies link', () => {
    const storage = memoryStorage({ [AUDIENCE_STORAGE_KEY]: 'client' })
    render(
      <AudienceProvider storage={storage}>
        <Probe />
      </AudienceProvider>,
    )
    act(() => {
      window.location.hash = '#companies'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })
    expect(text('audience')).toBe(Audience.Hiring)
    expect(storage.data.get(AUDIENCE_STORAGE_KEY)).toBe('hiring')

    act(() => {
      window.location.hash = '#about'
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })
    expect(text('audience')).toBe(Audience.Hiring)
  })

  it('works when storage is unavailable or broken', () => {
    const broken = memoryStorage()
    broken.breakIt()
    const { unmount } = render(
      <AudienceProvider storage={broken}>
        <Probe />
      </AudienceProvider>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'hiring' }))
    expect(text('audience')).toBe(Audience.Hiring)
    unmount()

    render(
      <AudienceProvider storage={null}>
        <Probe />
      </AudienceProvider>,
    )
    expect(text('needs')).toBe('true')
    fireEvent.click(screen.getByRole('button', { name: 'client' }))
    expect(text('needs')).toBe('false')
  })

  it('defaults to localStorage', () => {
    window.localStorage.setItem(AUDIENCE_STORAGE_KEY, 'hiring')
    render(
      <AudienceProvider>
        <Probe />
      </AudienceProvider>,
    )
    expect(text('audience')).toBe(Audience.Hiring)
    fireEvent.click(screen.getByRole('button', { name: 'client' }))
    expect(window.localStorage.getItem(AUDIENCE_STORAGE_KEY)).toBe('client')
  })

  it('stops listening for hash changes once unmounted', () => {
    const storage = memoryStorage()
    const { unmount } = render(
      <AudienceProvider storage={storage}>
        <Probe />
      </AudienceProvider>,
    )
    unmount()
    window.location.hash = '#companies'
    window.dispatchEvent(new HashChangeEvent('hashchange'))
    expect(storage.data.size).toBe(0)
  })
})

describe('useAudience without a provider', () => {
  it('falls back to the project view so components render on their own', () => {
    render(<Probe />)
    expect(text('audience')).toBe(Audience.Client)
    expect(text('needs')).toBe('false')
    fireEvent.click(screen.getByRole('button', { name: 'hiring' }))
    expect(text('audience')).toBe(Audience.Client)
  })
})
