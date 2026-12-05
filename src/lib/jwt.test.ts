import { describe, expect, it } from 'vitest'
import { decodeJwt } from './jwt'
import { encodeBase64 } from './textBase64'

const part = (text: string) => encodeBase64(text).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
const token = (payload: string, header = '{"alg":"HS256"}') => `${part(header)}.${part(payload)}.sig`
const NOW = Date.UTC(2026, 0, 1)
const seconds = NOW / 1000

describe('decodeJwt', () => {
  it('decodes the header and payload', () => {
    const result = decodeJwt(token('{"sub":"1","name":"Zoë"}'), NOW)
    expect(result).toMatchObject({
      ok: true,
      header: '{\n  "alg": "HS256"\n}',
      payload: '{\n  "sub": "1",\n  "name": "Zoë"\n}',
      signature: 'sig',
      status: 'no-expiry',
    })
  })

  it('accepts a Bearer prefix and line breaks', () => {
    const t = token('{"sub":"1"}')
    expect(decodeJwt(`Bearer ${t.slice(0, 10)}\n${t.slice(10)}`, NOW).ok).toBe(true)
  })

  it('keeps the precision of large numbers', () => {
    const result = decodeJwt(token('{"id":12345678901234567890}'), NOW)
    expect(result.ok && result.payload).toContain('12345678901234567890')
  })

  it('reads the time claims and works out the status', () => {
    const expired = decodeJwt(token(`{"iat":${seconds - 100},"exp":${seconds - 1}}`), NOW)
    expect(expired.ok && expired.status).toBe('expired')
    expect(expired.ok && expired.times.map((t) => t.claim)).toEqual(['iat', 'exp'])

    const early = decodeJwt(token(`{"nbf":${seconds + 60}}`), NOW)
    expect(early.ok && early.status).toBe('not-yet-valid')

    const active = decodeJwt(token(`{"exp":${seconds + 60}}`), NOW)
    expect(active.ok && active.status).toBe('active')
  })

  it('skips time claims that are not usable dates', () => {
    const result = decodeJwt(token('{"exp":"soon","iat":1e20}'), NOW)
    expect(result.ok && result.times).toEqual([])
  })

  it('explains what is wrong with a bad token', () => {
    expect(decodeJwt('  ')).toMatchObject({ ok: false, empty: true })
    expect(decodeJwt('a.b')).toMatchObject({ message: 'A JWT has three parts separated by dots' })
    expect(decodeJwt('a.b.c.d.e')).toMatchObject({ message: expect.stringContaining('encrypted') })
    expect(decodeJwt('$$.e30.x')).toMatchObject({ message: 'The header is not valid Base64' })
    expect(decodeJwt(token('[1]'))).toMatchObject({ message: 'The payload is not a JSON object' })
  })
})
