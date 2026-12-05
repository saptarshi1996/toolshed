import { parseJson } from './jsonDiff'
import { prettyJson } from './jsonParse'
import { minifyJson } from './jsonStringify'

export type FormatStyle = '2' | '4' | 'tab' | 'minify'

export type FormatResult =
  | { ok: true; output: string }
  | { ok: false; empty: boolean; line: number; message: string }

const INDENT = { '2': '  ', '4': '    ', tab: '\t' }

/** Validates JSON, then re-indents or minifies its text, so key order and number precision are untouched. */
export function formatJson(src: string, style: FormatStyle): FormatResult {
  const parsed = parseJson(src)
  if (!parsed.ok) return { ok: false, empty: parsed.empty, line: parsed.line, message: parsed.message }
  return { ok: true, output: style === 'minify' ? minifyJson(src) : prettyJson(src, INDENT[style]) }
}
