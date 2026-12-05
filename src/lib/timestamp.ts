export type TimeUnit = 'seconds' | 'milliseconds' | 'microseconds' | 'nanoseconds'

export type TimeResult =
  | { ok: true; date: Date; /** Set when the input was a number. */ unit?: TimeUnit }
  | { ok: false; empty: boolean; message: string }

const ISO = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/i

const fail = (message: string): TimeResult => ({ ok: false, empty: false, message })

/** Guesses the unit of a Unix timestamp from its size, which is unambiguous for dates near the present. */
function unitOf(n: number): [TimeUnit, perMillisecond: number] {
  const size = Math.abs(n)
  if (size < 1e11) return ['seconds', 1e-3]
  if (size < 1e14) return ['milliseconds', 1]
  if (size < 1e17) return ['microseconds', 1e3]
  return ['nanoseconds', 1e6]
}

/** `Date` rolls 30 February over into March, so the parts are checked by hand. */
function isRealTime(y: number, month: number, day: number, h: number, min: number, s: number) {
  const date = new Date(0)
  date.setUTCFullYear(y, month - 1, day)
  return date.getUTCMonth() === month - 1 && date.getUTCDate() === day && h < 24 && min < 60 && s < 60
}

/**
 * Reads a Unix timestamp or an ISO 8601 date. As in JavaScript, a date with no time is midnight UTC,
 * and a time with no offset is local.
 */
export function parseTime(input: string): TimeResult {
  const text = input.trim()
  if (text === '') return { ok: false, empty: true, message: '' }

  if (/^-?\d+(\.\d+)?$/.test(text)) {
    const n = Number(text)
    const [unit, perMillisecond] = unitOf(n)
    const date = new Date(n / perMillisecond)
    return Number.isNaN(date.getTime()) ? fail('That number is out of range') : { ok: true, date, unit }
  }

  const m = ISO.exec(text)
  if (!m) return fail('Enter a Unix timestamp or a date such as 2026-01-31T12:00:00Z')
  const [y, month, day, h, min, s] = m.slice(1).map((part) => Number(part ?? 0))
  const date = new Date(text.replace(' ', 'T').toUpperCase())
  if (!isRealTime(y, month, day, h, min, s) || Number.isNaN(date.getTime())) return fail('That date does not exist')
  return { ok: true, date }
}

const STEPS: Array<[Intl.RelativeTimeFormatUnit, seconds: number]> = [
  ['year', 31_536_000],
  ['month', 2_592_000],
  ['day', 86_400],
  ['hour', 3600],
  ['minute', 60],
  ['second', 1],
]

/** "3 days ago" or "in 2 hours", rounded down to the largest unit that fits. */
export function relativeTime(date: Date, now = Date.now()): string {
  const seconds = (date.getTime() - now) / 1000
  const [unit, size] = STEPS.find(([, s]) => Math.abs(seconds) >= s) ?? STEPS[STEPS.length - 1]
  return new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(Math.trunc(seconds / size), unit)
}
