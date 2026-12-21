import { useContext } from 'react'
import { AudienceContext } from '../context/audience'
import { sectionNumber } from '../lib/audience'
import type { SectionId } from '../types/audience'

/** The current audience, its config and palette, and a way to switch. */
export const useAudience = () => useContext(AudienceContext)

/** The section's two-digit number in the current layout ("01"), or null when the layout leaves it out. */
export function useSectionNumber(id: SectionId): string | null {
  const { config } = useAudience()
  return sectionNumber(config.sections, id)
}
