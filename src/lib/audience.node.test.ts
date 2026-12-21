// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { browserStorage, readStoredAudience, resolveInitialAudience } from './audience'

// Outside a browser (pre-rendering, tests in Node) there is no window at all.
describe('audience logic without a browser', () => {
  it('has no storage and still resolves a first view', () => {
    expect(typeof window).toBe('undefined')
    expect(browserStorage()).toBeNull()
    expect(readStoredAudience(browserStorage())).toBeNull()
    expect(resolveInitialAudience('', readStoredAudience(browserStorage()))).toMatchObject({ needsChoice: true })
  })
})
