import { parseJson } from './jsonDiff'
import { prettyJson } from './jsonParse'
import { decodeBase64 } from './textBase64'

export interface TimeClaim {
  claim: 'iat' | 'nbf' | 'exp'
  label: string
  date: Date
}

export type JwtStatus = 'expired' | 'not-yet-valid' | 'active' | 'no-expiry'

export type JwtResult =
  | { ok: true; header: string; payload: string; signature: string; times: TimeClaim[]; status: JwtStatus }
  | { ok: false; empty: boolean; message: string }

const CLAIMS = [
  ['iat', 'Issued at'],
  ['nbf', 'Not before'],
  ['exp', 'Expires'],
] as const

const fail = (message: string) => ({ ok: false as const, empty: false, message })

/** Reads one dot-separated part, which must be a Base64url-encoded JSON object. */
function readPart(part: string, name: string) {
  const decoded = decodeBase64(part)
  if (!decoded.ok) return fail(`The ${name} is not valid Base64`)
  const parsed = parseJson(decoded.output)
  if (!parsed.ok || typeof parsed.value !== 'object' || parsed.value === null || Array.isArray(parsed.value)) {
    return fail(`The ${name} is not a JSON object`)
  }
  // Indented from the text, so large numbers keep their precision.
  return { ok: true as const, text: prettyJson(decoded.output), value: parsed.value as Record<string, unknown> }
}

/** Decodes a JSON Web Token. The signature is not verified. */
export function decodeJwt(input: string, now = Date.now()): JwtResult {
  const token = input.trim().replace(/^Bearer\s+/i, '').replace(/\s+/g, '')
  if (token === '') return { ok: false, empty: true, message: '' }

  const parts = token.split('.')
  if (parts.length === 5) return fail('This is an encrypted token (JWE), which cannot be read without its key')
  if (parts.length !== 3) return fail('A JWT has three parts separated by dots')

  const header = readPart(parts[0], 'header')
  if (!header.ok) return header
  const payload = readPart(parts[1], 'payload')
  if (!payload.ok) return payload

  const times: TimeClaim[] = []
  for (const [claim, label] of CLAIMS) {
    const value = payload.value[claim]
    if (typeof value !== 'number') continue
    const date = new Date(value * 1000)
    if (!Number.isNaN(date.getTime())) times.push({ claim, label, date })
  }

  const at = (claim: TimeClaim['claim']) => times.find((t) => t.claim === claim)?.date.getTime()
  const exp = at('exp')
  const nbf = at('nbf')
  const status: JwtStatus =
    exp !== undefined && now >= exp
      ? 'expired'
      : nbf !== undefined && now < nbf
        ? 'not-yet-valid'
        : exp === undefined
          ? 'no-expiry'
          : 'active'

  return { ok: true, header: header.text, payload: payload.text, signature: parts[2], times, status }
}
