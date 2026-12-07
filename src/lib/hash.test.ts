import { describe, expect, it } from 'vitest'
import { hashText } from './hash'

describe('hashText', () => {
  it('matches the published digests of "abc"', async () => {
    const hashes = Object.fromEntries(await hashText('abc'))
    expect(hashes['SHA-1']).toBe('a9993e364706816aba3e25717850c26c9cd0d89d')
    expect(hashes['SHA-256']).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad')
    expect(hashes['SHA-384']).toHaveLength(96)
    expect(hashes['SHA-512']).toHaveLength(128)
  })
})
