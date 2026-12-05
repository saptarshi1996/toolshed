import { describe, expect, it } from 'vitest'
import { parseTime, relativeTime } from './timestamp'

const iso = (input: string) => {
  const result = parseTime(input)
  return result.ok ? result.date.toISOString() : result.message
}

describe('parseTime', () => {
  it('detects the unit of a timestamp', () => {
    const expected = '2023-11-14T22:13:20.000Z'
    expect(parseTime('1700000000')).toMatchObject({ unit: 'seconds' })
    expect(parseTime('1700000000000')).toMatchObject({ unit: 'milliseconds' })
    expect(parseTime('1700000000000000')).toMatchObject({ unit: 'microseconds' })
    expect(parseTime('1700000000000000000')).toMatchObject({ unit: 'nanoseconds' })
    for (const n of ['1700000000', '1700000000000', '1700000000000000', '1700000000000000000']) expect(iso(n)).toBe(expected)
    expect(iso('0')).toBe('1970-01-01T00:00:00.000Z')
    expect(iso('-1')).toBe('1969-12-31T23:59:59.000Z')
  })

  it('reads ISO dates', () => {
    expect(iso('2026-01-31')).toBe('2026-01-31T00:00:00.000Z')
    expect(iso('2026-01-31T12:00:00Z')).toBe('2026-01-31T12:00:00.000Z')
    expect(iso('2026-01-31 12:00+05:30')).toBe('2026-01-31T06:30:00.000Z')
  })

  it('rejects what it cannot read', () => {
    expect(parseTime(' ')).toMatchObject({ ok: false, empty: true })
    expect(iso('next tuesday')).toContain('Enter a Unix timestamp')
    expect(iso('2026-02-30')).toBe('That date does not exist')
    expect(iso('2026-01-01T24:00:00Z')).toBe('That date does not exist')
    expect(iso('9'.repeat(30))).toBe('That number is out of range')
  })
})

describe('relativeTime', () => {
  const now = Date.UTC(2026, 0, 10)
  it('describes the distance from now', () => {
    expect(relativeTime(new Date(Date.UTC(2026, 0, 7)), now)).toBe('3 days ago')
    expect(relativeTime(new Date(Date.UTC(2026, 0, 10, 2)), now)).toBe('in 2 hours')
    expect(relativeTime(new Date(now), now)).toBe('now')
  })
})
