import { describe, expect, it } from 'vitest'
import { generateUuids } from './uuid'

const shape = (version: number) => new RegExp(`^[0-9a-f]{8}-[0-9a-f]{4}-${version}[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$`)

describe('generateUuids', () => {
  it('makes distinct version 4 UUIDs', () => {
    const ids = generateUuids('v4', 100)
    expect(new Set(ids).size).toBe(100)
    for (const id of ids) expect(id).toMatch(shape(4))
  })

  it('puts the time at the front of version 7', () => {
    const [id] = generateUuids('v7', 1, 0x0192_3456_789a)
    expect(id).toMatch(shape(7))
    expect(id.startsWith('01923456-789a-')).toBe(true)
  })

  it('keeps a large version 7 batch in order', () => {
    const ids = generateUuids('v7', 5000, 1_700_000_000_000)
    expect([...ids].sort()).toEqual(ids)
    expect(new Set(ids).size).toBe(5000)
  })
})
