// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { highlightSegments } from './text'

const plain = (text: string) => ({ text, highlight: false })
const hl = (text: string) => ({ text, highlight: true })

describe('highlightSegments', () => {
  it('returns the whole text when nothing is highlighted', () => {
    expect(highlightSegments('Hello world', [])).toEqual([plain('Hello world')])
  })

  it('returns nothing for empty text', () => {
    expect(highlightSegments('', ['a'])).toEqual([])
  })

  it('highlights a phrase at the start, middle and end', () => {
    expect(highlightSegments('ab cd ef', ['ab'])).toEqual([hl('ab'), plain(' cd ef')])
    expect(highlightSegments('ab cd ef', ['cd'])).toEqual([plain('ab '), hl('cd'), plain(' ef')])
    expect(highlightSegments('ab cd ef', ['ef'])).toEqual([plain('ab cd '), hl('ef')])
    expect(highlightSegments('ab', ['ab'])).toEqual([hl('ab')])
  })

  it('keeps segments in reading order whatever order the phrases come in', () => {
    expect(highlightSegments('one two three', ['three', 'one'])).toEqual([hl('one'), plain(' two '), hl('three')])
  })

  it('handles adjacent phrases without an empty segment between them', () => {
    expect(highlightSegments('abcd', ['ab', 'cd'])).toEqual([hl('ab'), hl('cd')])
    expect(highlightSegments('abcd', ['cd', 'ab'])).toEqual([hl('ab'), hl('cd')])
  })

  it('ignores phrases that are missing, empty or repeated', () => {
    expect(highlightSegments('ab cd', ['zz', '', 'cd', 'cd'])).toEqual([plain('ab '), hl('cd')])
  })

  it('is case-sensitive and highlights only the first occurrence', () => {
    expect(highlightSegments('AI and ai and AI', ['AI'])).toEqual([hl('AI'), plain(' and ai and AI')])
  })

  it('prefers the longer phrase where two overlap', () => {
    expect(highlightSegments('20+ courier integrations', ['courier', '20+ courier integrations'])).toEqual([
      hl('20+ courier integrations'),
    ])
  })

  it('lets the phrase listed first win a tie between overlapping phrases', () => {
    expect(highlightSegments('abcdef', ['bcd', 'abc'])).toEqual([plain('a'), hl('bcd'), plain('ef')])
    expect(highlightSegments('abcdef', ['abc', 'bcd'])).toEqual([hl('abc'), plain('def')])
  })

  it('treats phrases literally, not as patterns', () => {
    expect(highlightSegments('a.b a+b', ['a+b'])).toEqual([plain('a.b '), hl('a+b')])
  })
})
