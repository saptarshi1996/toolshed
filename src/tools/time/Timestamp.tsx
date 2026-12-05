import { useMemo, useState } from 'react'
import { ValueList } from '../../components/ValueList'
import { parseTime, relativeTime } from '../../lib/timestamp'
import '../../components/ToolPage.css'
import '../../components/ValueList.css'

export function Timestamp() {
  const [input, setInput] = useState('')

  const result = useMemo(() => parseTime(input), [input])
  const error = !result.ok && !result.empty ? result.message : null

  const values: Array<[string, string]> = result.ok
    ? [
        ['Unix seconds', String(Math.floor(result.date.getTime() / 1000))],
        ['Unix milliseconds', String(result.date.getTime())],
        ['ISO 8601', result.date.toISOString()],
        ['UTC', result.date.toUTCString()],
        ['Local', result.date.toString()],
        ['Relative', relativeTime(result.date)],
      ]
    : []

  return (
    <div className="tool-page">
      <div className="tool-head">
        <h1>Convert Timestamp</h1>
      </div>
      <p className="tool-sub">Turn a Unix timestamp into a readable date, or a date back into a timestamp.</p>

      <div className="tool-work">
        <section className="card">
          <div className="field-row">
            <input
              className="field"
              aria-label="Timestamp or date"
              placeholder="1700000000 or 2026-01-31T12:00:00Z"
              spellCheck={false}
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="link link-primary" onClick={() => setInput(String(Math.floor(Date.now() / 1000)))}>
              Now
            </button>
            <button className="link" disabled={input === ''} onClick={() => setInput('')}>
              Clear
            </button>
          </div>
          {error && (
            <p className="field-note field-note-bad" role="alert">
              {error}
            </p>
          )}
          {result.ok && result.unit && <p className="field-note">Read as {result.unit}.</p>}
          {result.ok && <ValueList values={values} />}
        </section>
      </div>
    </div>
  )
}
