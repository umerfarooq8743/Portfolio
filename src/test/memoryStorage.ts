import type { AudienceStorage } from '../lib/audience'

/** In-memory stand-in for localStorage, with a switch to make it fail like a locked-down browser. */
export function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial))
  let broken = false
  const storage: AudienceStorage & { data: Map<string, string>; breakIt: () => void } = {
    data,
    breakIt: () => {
      broken = true
    },
    getItem: (key) => {
      if (broken) throw new DOMException('denied', 'SecurityError')
      return data.get(key) ?? null
    },
    setItem: (key, value) => {
      if (broken) throw new DOMException('quota', 'QuotaExceededError')
      data.set(key, value)
    },
  }
  return storage
}
