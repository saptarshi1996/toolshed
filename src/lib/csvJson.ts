export type CsvJsonResult =
  | { ok: true; output: string; rows: number; columns: number; delimiter: ',' | ';' | '\t' }
  | { ok: false; empty: boolean; line: number; message: string }

interface Row {
  /** Line of the text the row starts on. */
  line: number
  cells: Array<{ text: string; quoted: boolean }>
}

class CsvError extends Error {
  line: number
  constructor(message: string, line: number) {
    super(message)
    this.line = line
  }
}

/** The delimiter that appears most in the first line, outside quotes. Comma when there is none. */
function detectDelimiter(text: string): ',' | ';' | '\t' {
  const counts = { ',': 0, ';': 0, '\t': 0 }
  let quoted = false
  for (const c of text) {
    if (c === '"') quoted = !quoted
    else if (!quoted && c === '\n') break
    else if (!quoted && c in counts) counts[c as keyof typeof counts]++
  }
  return (Object.keys(counts) as Array<keyof typeof counts>).reduce((best, d) => (counts[d] > counts[best] ? d : best))
}

/** Splits RFC 4180 CSV into rows of cells. Quoted cells may hold delimiters, quotes and line breaks. */
function readRows(text: string, delimiter: string): Row[] {
  const rows: Row[] = []
  let i = 0
  let line = 1
  while (i < text.length) {
    const row: Row = { line, cells: [] }
    for (;;) {
      let cell = ''
      const quoted = text[i] === '"'
      if (quoted) {
        const opened = line
        i++
        for (;;) {
          if (i >= text.length) throw new CsvError('A quoted value is never closed', opened)
          if (text[i] === '"') {
            if (text[i + 1] !== '"') break
            i++
          } else if (text[i] === '\n') line++
          cell += text[i++]
        }
        i++
        if (i < text.length && text[i] !== delimiter && text[i] !== '\n' && text[i] !== '\r') {
          throw new CsvError('Text follows a closing quote', line)
        }
      } else {
        const from = i
        while (i < text.length && text[i] !== delimiter && text[i] !== '\n' && text[i] !== '\r') i++
        cell = text.slice(from, i)
      }
      row.cells.push({ text: cell, quoted })
      if (text[i] !== delimiter) break
      i++
    }
    if (text[i] === '\r') i++
    if (text[i] === '\n') i++
    line++
    // A blank line is not a row.
    if (row.cells.length > 1 || row.cells[0].quoted || row.cells[0].text !== '') rows.push(row)
  }
  return rows
}

/**
 * Types a value only when nothing is lost: numbers must read back exactly as written, so `007`,
 * `1.50` and very long IDs stay strings. Quoted values are always strings.
 */
function value({ text, quoted }: Row['cells'][number], detectTypes: boolean): string {
  if (detectTypes && !quoted) {
    if (text === 'true' || text === 'false' || text === 'null') return text
    if (text !== '' && String(Number(text)) === text && Number.isFinite(Number(text))) return text
  }
  return JSON.stringify(text)
}

/** Turns CSV with a header row into a JSON array of objects, one per row. */
export function csvToJson(src: string, detectTypes: boolean): CsvJsonResult {
  const text = src.replace(/^\uFEFF/, '')
  if (text.trim() === '') return { ok: false, empty: true, line: 0, message: '' }

  try {
    const delimiter = detectDelimiter(text)
    const [header, ...rows] = readRows(text, delimiter)
    const names = header.cells.map((c, i) => c.text || `column_${i + 1}`)
    const repeated = names.find((name, i) => names.indexOf(name) !== i)
    if (repeated !== undefined) throw new CsvError(`The column "${repeated}" appears twice`, header.line)
    if (rows.length === 0) throw new CsvError('There is a header but no rows', header.line)

    // Written by hand, not through an object, so columns keep their order even when named like numbers.
    const keys = names.map((name) => JSON.stringify(name))
    const objects = rows.map((row) => {
      if (row.cells.length > names.length) {
        throw new CsvError(`This row has ${row.cells.length} values for ${names.length} ${names.length === 1 ? 'column' : 'columns'}`, row.line)
      }
      const fields = keys.map((key, i) => `    ${key}: ${value(row.cells[i] ?? { text: '', quoted: true }, detectTypes)}`)
      return `  {\n${fields.join(',\n')}\n  }`
    })

    return { ok: true, output: `[\n${objects.join(',\n')}\n]`, rows: rows.length, columns: names.length, delimiter }
  } catch (e) {
    if (e instanceof CsvError) return { ok: false, empty: false, line: e.line, message: e.message }
    throw e
  }
}
