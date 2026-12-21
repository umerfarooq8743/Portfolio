export interface TextSegment {
  text: string
  highlight: boolean
}

/**
 * Splits `text` so each phrase in `phrases` becomes its own highlighted segment.
 * Matching is exact and case-sensitive; only the first occurrence of each phrase is
 * used. Where two phrases overlap the longer wins, or on a tie the one listed first.
 * Empty segments are dropped.
 */
export function highlightSegments(text: string, phrases: readonly string[]): TextSegment[] {
  const ranges: [number, number][] = []
  const byLength = [...new Set(phrases)].filter((p) => p.length > 0).sort((a, b) => b.length - a.length)

  for (const phrase of byLength) {
    const start = text.indexOf(phrase)
    if (start === -1) continue
    const end = start + phrase.length
    if (ranges.some(([s, e]) => start < e && end > s)) continue
    ranges.push([start, end])
  }
  ranges.sort((a, b) => a[0] - b[0])

  const segments: TextSegment[] = []
  let cursor = 0
  for (const [start, end] of ranges) {
    if (start > cursor) segments.push({ text: text.slice(cursor, start), highlight: false })
    segments.push({ text: text.slice(start, end), highlight: true })
    cursor = end
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor), highlight: false })
  return segments
}
