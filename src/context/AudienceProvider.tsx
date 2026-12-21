import { useCallback, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import type { Audience } from '../types/audience'
import {
  audienceFromHash,
  browserStorage,
  hashForAudience,
  readStoredAudience,
  resolveInitialAudience,
  writeStoredAudience,
  type AudienceStorage,
} from '../lib/audience'
import { AudienceContext, audienceValue } from './audience'

interface AudienceProviderProps {
  children: ReactNode
  /** Where the choice is remembered. Defaults to localStorage; pass null to remember nothing. */
  storage?: AudienceStorage | null
}

/**
 * Owns the visitor's audience: works out the first view from the URL and the
 * remembered choice, follows `#clients` / `#companies` links, and marks the
 * root element (`data-audience`) so the accent colours follow the view.
 */
export function AudienceProvider({ children, storage: storageProp }: AudienceProviderProps) {
  const [storage] = useState(() => (storageProp === undefined ? browserStorage() : storageProp))
  const [state, setState] = useState(() => resolveInitialAudience(window.location.hash, readStoredAudience(storage)))

  const choose = useCallback(
    (audience: Audience) => {
      writeStoredAudience(storage, audience)
      // Keep a shared #clients / #companies link in step with the view on screen.
      if (audienceFromHash(window.location.hash)) history.replaceState(null, '', hashForAudience(audience))
      setState({ audience, needsChoice: false })
    },
    [storage],
  )

  // Before paint, so the accent never flashes from one audience's colour to the other's.
  useLayoutEffect(() => {
    document.documentElement.dataset.audience = state.audience
  }, [state.audience])

  // Links to #clients / #companies switch the view in place.
  useEffect(() => {
    const onHash = () => {
      const audience = audienceFromHash(window.location.hash)
      if (!audience) return
      writeStoredAudience(storage, audience)
      setState({ audience, needsChoice: false })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [storage])

  const value = useMemo(() => audienceValue(state.audience, state.needsChoice, choose), [state, choose])

  return <AudienceContext.Provider value={value}>{children}</AudienceContext.Provider>
}
