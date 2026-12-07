import { useDeferredValue, useMemo, useState } from 'react'
import { CopyButton, PasteButton } from '../../components/ClipboardButtons'
import { Editor } from '../../components/Editor'
import { csvToJson } from '../../lib/csvJson'
import { downloadText } from '../../lib/download'
import '../../components/ToolPage.css'

const DELIMITERS = { ',': 'comma', ';': 'semicolon', '\t': 'tab' }

export function FromCsv() {
  const [input, setInput] = useState('')
  const [detectTypes, setDetectTypes] = useState(true)

  const deferred = useDeferredValue(input)
  const result = useMemo(() => csvToJson(deferred, detectTypes), [deferred, detectTypes])
  const error = !result.ok && !result.empty ? result : null
  const output = result.ok ? result.output : ''

  return (
    <div className="tool-page">
      <div className="tool-head">
        <h1>CSV to JSON</h1>
        <label className="switch">
          <input type="checkbox" checked={detectTypes} onChange={(e) => setDetectTypes(e.target.checked)} />
          Detect numbers and booleans
        </label>
      </div>
      <p className="tool-sub">The first row names the fields. Commas, semicolons and tabs are detected.</p>

      <div className="tool-work">
        <div className="panes">
          <section className="pane">
            <header className="pane-head">
              <h2>CSV</h2>
              <span className={error ? 'pane-status pane-status-bad' : 'pane-status'}>
                {error ? `Line ${error.line} · ${error.message}` : result.ok ? `Split by ${DELIMITERS[result.delimiter]}` : ''}
              </span>
              <PasteButton onPaste={setInput} />
              <button className="link" disabled={input === ''} onClick={() => setInput('')}>
                Clear
              </button>
            </header>
            <Editor
              value={input}
              onChange={setInput}
              marks={error ? { [error.line]: 'err' } : {}}
              label="CSV input"
              placeholderText="Paste CSV here"
              plain
            />
          </section>

          <section className="pane">
            <header className="pane-head">
              <h2>JSON</h2>
              <span className="pane-status">{result.ok ? `${result.rows.toLocaleString()} ${result.rows === 1 ? 'row' : 'rows'} · ${result.columns} ${result.columns === 1 ? 'column' : 'columns'}` : ''}</span>
              <CopyButton text={output} />
              <button className="link link-primary" disabled={!result.ok} onClick={() => downloadText(output, 'data.json', 'application/json')}>
                Download
              </button>
            </header>
            <Editor
              value={output}
              onChange={() => {}}
              marks={{}}
              label="JSON output"
              placeholderText={error ? 'Fix the CSV to see the JSON' : 'The JSON appears here'}
              readOnly
            />
          </section>
        </div>
      </div>
    </div>
  )
}
