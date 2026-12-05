import { useMemo, useState } from 'react'
import { CopyButton, PasteButton } from '../../components/ClipboardButtons'
import { Editor } from '../../components/Editor'
import { Segmented } from '../../components/Segmented'
import { formatJson, type FormatStyle } from '../../lib/jsonFormat'
import '../../components/ToolPage.css'

const STYLES: Array<[FormatStyle, string]> = [
  ['2', '2 spaces'],
  ['4', '4 spaces'],
  ['tab', 'Tabs'],
  ['minify', 'Minify'],
]

export function Format() {
  const [input, setInput] = useState('')
  const [style, setStyle] = useState<FormatStyle>('2')

  const result = useMemo(() => formatJson(input, style), [input, style])
  const error = !result.ok && !result.empty ? result : null
  const output = result.ok ? result.output : ''

  return (
    <div className="tool-page">
      <div className="tool-head">
        <h1>Format JSON</h1>
        <div className="tool-options">
          <Segmented label="Output style" value={style} options={STYLES} onChange={setStyle} />
        </div>
      </div>
      <p className="tool-sub">Check that JSON is valid, then indent or minify it. Key order and numbers stay as written.</p>

      <div className="tool-work">
        <div className="panes">
          <section className="pane">
            <header className="pane-head">
              <h2>Input</h2>
              <span className={error ? 'pane-status pane-status-bad' : 'pane-status'}>
                {error ? `Line ${error.line} · ${error.message}` : result.ok ? 'Valid JSON' : ''}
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
              label="JSON input"
              placeholderText="Paste JSON here"
            />
          </section>

          <section className="pane">
            <header className="pane-head">
              <h2>Output</h2>
              <span className="pane-status">{output ? `${output.length} characters` : ''}</span>
              <CopyButton text={output} />
            </header>
            <Editor
              value={output}
              onChange={() => {}}
              marks={{}}
              label="Formatted output"
              placeholderText={error ? 'Fix the JSON to see the result' : 'The result appears here'}
              readOnly
              wrap={style === 'minify'}
            />
          </section>
        </div>
      </div>
    </div>
  )
}
