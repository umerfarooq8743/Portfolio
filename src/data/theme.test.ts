// @vitest-environment node
/// <reference types="node" />
// This file reads source files from disk, so it runs in Node and uses Node's types.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { Audience } from '../types/audience'
import { accentPalettes, paletteVariables, type AccentPalette } from './theme'

const srcDir = fileURLToPath(new URL('..', import.meta.url))
const css = readFileSync(join(srcDir, 'index.css'), 'utf8')

/** Every non-test source file under src/, as [path, text]. */
function sources(dir = srcDir): [string, string][] {
  return readdirSync(dir).flatMap((name): [string, string][] => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return sources(path)
    return /\.(tsx?|css)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [[path, readFileSync(path, 'utf8')]] : []
  })
}

/** The declarations inside the first block whose selector starts with `selector`. */
function block(selector: string): string {
  const start = css.indexOf(`${selector} {`)
  expect(start, `${selector} block`).toBeGreaterThan(-1)
  return css.slice(start, css.indexOf('}', start))
}

const declared = (body: string, variable: string) => body.match(new RegExp(`${variable}:\\s*(#[0-9a-f]{6})`, 'i'))?.[1]

const keys = Object.keys(paletteVariables) as (keyof AccentPalette)[]

describe('accent palettes', () => {
  it('match the client accents declared in @theme', () => {
    const theme = block('@theme')
    for (const key of keys) expect(declared(theme, paletteVariables[key]), key).toBe(accentPalettes[Audience.Client][key])
  })

  it('match the hiring accents declared for data-audience="hiring"', () => {
    const hiring = block(":root[data-audience='hiring']")
    for (const key of keys) expect(declared(hiring, paletteVariables[key]), key).toBe(accentPalettes[Audience.Hiring][key])
  })

  it('give the two views clearly different accents', () => {
    expect(accentPalettes[Audience.Client].signal).not.toBe(accentPalettes[Audience.Hiring].signal)
  })

  it('keep a valid hex colour for every entry', () => {
    for (const audience of Object.values(Audience)) {
      for (const key of keys) expect(accentPalettes[audience][key]).toMatch(/^#[0-9a-f]{6}$/)
    }
  })
})

describe('no hard-coded accent left behind', () => {
  // The pre-redesign orange, written as hex or rgb(a) — it would ignore the audience theme.
  const legacy = /#ff6b3d|#ff9a72|#ff7d55|255,\s*107,\s*61|255 107 61/i

  it('in any component, hook or stylesheet', () => {
    const files = sources()
    expect(files.length).toBeGreaterThan(30)
    const offenders = files
      .filter(([, text]) => legacy.test(text))
      .map(([file]) => file)
    expect(offenders).toEqual([])
  })
})
