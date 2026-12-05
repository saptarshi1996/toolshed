import { describe, expect, it } from 'vitest'
import { formatJson } from './jsonFormat'

const SRC = '{ "b": 1.50, "a": [12345678901234567890, {}] }'

describe('formatJson', () => {
  it('indents with the chosen unit, keeping key order and numbers as written', () => {
    expect(formatJson(SRC, '2')).toEqual({
      ok: true,
      output: '{\n  "b": 1.50,\n  "a": [\n    12345678901234567890,\n    {}\n  ]\n}',
    })
    expect(formatJson('[1]', '4')).toEqual({ ok: true, output: '[\n    1\n]' })
    expect(formatJson('[1]', 'tab')).toEqual({ ok: true, output: '[\n\t1\n]' })
  })

  it('minifies', () => {
    expect(formatJson(SRC, 'minify')).toEqual({ ok: true, output: '{"b":1.50,"a":[12345678901234567890,{}]}' })
  })

  it('reports where invalid JSON fails', () => {
    expect(formatJson('{\n  "a": 1,\n}', '2')).toMatchObject({ ok: false, line: 3, message: 'Expected a quoted key' })
    expect(formatJson('', '2')).toMatchObject({ ok: false, empty: true })
  })
})
