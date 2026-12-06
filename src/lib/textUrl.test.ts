import { describe, expect, it } from 'vitest'
import { convertUrl } from './textUrl'

describe('convertUrl', () => {
  const url = 'https://example.com/a b?q=x&y=é'

  it('encodes a component or a whole URL', () => {
    expect(convertUrl('a b&c=é', 'encode', 'component')).toEqual({ ok: true, output: 'a%20b%26c%3D%C3%A9' })
    expect(convertUrl(url, 'encode', 'url')).toEqual({ ok: true, output: 'https://example.com/a%20b?q=x&y=%C3%A9' })
  })

  it('decodes, keeping separators encoded for a whole URL', () => {
    expect(convertUrl('a%20b%26c', 'decode', 'component')).toEqual({ ok: true, output: 'a b&c' })
    expect(convertUrl('a%20b%26c', 'decode', 'url')).toEqual({ ok: true, output: 'a b%26c' })
  })

  it('reports input it cannot convert', () => {
    expect(convertUrl('100%', 'decode', 'component')).toMatchObject({ ok: false })
    expect(convertUrl('\ud800', 'encode', 'component')).toMatchObject({ ok: false })
  })
})
