import { describe, expect, it } from 'vitest'
import { decodeBase64, encodeBase64 } from './textBase64'

describe('encodeBase64', () => {
  it('encodes ASCII', () => {
    expect(encodeBase64('Hello, World!')).toBe('SGVsbG8sIFdvcmxkIQ==')
  })

  it('returns an empty string for empty input', () => {
    expect(encodeBase64('')).toBe('')
  })

  it('encodes non-ASCII text as UTF-8', () => {
    expect(encodeBase64('héllo ✓')).toBe('aMOpbGxvIOKckw==')
    expect(encodeBase64('😀')).toBe('8J+YgA==')
  })

  it('handles large input', () => {
    const out = encodeBase64('a'.repeat(100000))
    expect(out.length).toBe(Math.ceil(100000 / 3) * 4)
  })
})

describe('decodeBase64', () => {
  it('decodes ASCII and UTF-8', () => {
    expect(decodeBase64('SGVsbG8sIFdvcmxkIQ==')).toEqual({ ok: true, output: 'Hello, World!' })
    expect(decodeBase64('8J+YgA==')).toEqual({ ok: true, output: '😀' })
  })

  it('accepts missing padding, whitespace and URL-safe characters', () => {
    expect(decodeBase64('aGk')).toEqual({ ok: true, output: 'hi' })
    expect(decodeBase64('aG\nk=')).toEqual({ ok: true, output: 'hi' })
    expect(decodeBase64('4pyT')).toEqual({ ok: true, output: '✓' })
    expect(decodeBase64('--8_')).toMatchObject({ ok: false })
  })

  it('treats empty input as empty output', () => {
    expect(decodeBase64('')).toEqual({ ok: true, output: '' })
  })

  it('rejects invalid input', () => {
    expect(decodeBase64('a$b')).toMatchObject({ ok: false })
    expect(decodeBase64('a')).toMatchObject({ ok: false })
  })
})
