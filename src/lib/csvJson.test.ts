import { describe, expect, it } from 'vitest'
import { csvToJson } from './csvJson'

const parsed = (csv: string, types = true) => {
  const result = csvToJson(csv, types)
  return result.ok ? (JSON.parse(result.output) as unknown) : result.message
}

describe('csvToJson', () => {
  it('makes one object per row, using the header for keys', () => {
    expect(parsed('name,age\nAda,36\nLin,41\n')).toEqual([
      { name: 'Ada', age: 36 },
      { name: 'Lin', age: 41 },
    ])
  })

  it('reads quoted values, CRLF, a byte-order mark and blank lines', () => {
    expect(parsed('\uFEFFa,b\r\n"x, y","say ""hi""\nthere"\r\n\r\n')).toEqual([{ a: 'x, y', b: 'say "hi"\nthere' }])
  })

  it('detects semicolons and tabs', () => {
    expect(csvToJson('a;b\n1;2', true)).toMatchObject({ delimiter: ';', columns: 2 })
    expect(csvToJson('a\tb\n1\t2', true)).toMatchObject({ delimiter: '\t', columns: 2 })
  })

  it('types a value only when nothing is lost', () => {
    expect(parsed('a,b,c,d,e,f,g\n007,1.50,12345678901234567890,"5",true,null,-2.5')).toEqual([
      { a: '007', b: '1.50', c: '12345678901234567890', d: '5', e: true, f: null, g: -2.5 },
    ])
    expect(parsed('a,b\n1,true', false)).toEqual([{ a: '1', b: 'true' }])
  })

  it('keeps column order and fills missing values', () => {
    const result = csvToJson('z,1,,__proto__\nx', true)
    expect(result.ok && result.output).toBe('[\n  {\n    "z": "x",\n    "1": "",\n    "column_3": "",\n    "__proto__": ""\n  }\n]')
  })

  it('reports problems with their line', () => {
    expect(csvToJson('a,b\n1,2,3', true)).toMatchObject({ line: 2, message: 'This row has 3 values for 2 columns' })
    expect(csvToJson('a\n"open\n', true)).toMatchObject({ line: 2, message: 'A quoted value is never closed' })
    expect(csvToJson('a\n"x"y', true)).toMatchObject({ line: 2, message: 'Text follows a closing quote' })
    expect(parsed('a,a\n1,2')).toBe('The column "a" appears twice')
    expect(parsed('a,b')).toBe('There is a header but no rows')
    expect(csvToJson(' \n', true)).toMatchObject({ empty: true })
  })
})
