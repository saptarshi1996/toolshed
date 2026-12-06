import { useMemo, useState } from 'react'
import { CopyButton, PasteButton } from '../../components/ClipboardButtons'
import { Editor } from '../../components/Editor'
import { Segmented } from '../../components/Segmented'
import { convertUrl, type UrlMode, type UrlScope } from '../../lib/textUrl'
import '../../components/ToolPage.css'

export function Url() {
  const [input, setInput] = useState('')
  const [mode, setMode] = useState<UrlMode>('encode')
  const [scope, setScope] = useState<UrlScope>('component')

  const result = useMemo(() => convertUrl(input, mode, scope), [input, mode, scope])
  const error = !result.ok ? result.message : null
  const output = result.ok ? result.output : ''

  return (
    <div className="tool-page">
      <div className="tool-head">
        <h1>Encode or Decode URL</h1>
        <div className="tool-options">
          <Segmented
            label="Direction"
            value={mode}
            options={[
              ['encode', 'Encode'],
              ['decode', 'Decode'],
            ]}
            onChange={setMode}
          />
          <Segmented
            label="Scope"
            value={scope}
            options={[
              ['component', 'Component'],
              ['url', 'Full URL'],
            ]}
            onChange={setScope}
          />
        </div>
      </div>
      <p className="tool-sub">
        Use Component for a single value such as a query parameter, and Full URL to keep separators like / ? and &amp;.
      </p>

      <div className="tool-work">
        <div className="panes">
          <section className="pane">
            <header className="pane-head">
              <h2>Input</h2>
              <span className={error ? 'pane-status pane-status-bad' : 'pane-status'}>{error ?? ''}</span>
              <PasteButton onPaste={setInput} />
              <button className="link" disabled={input === ''} onClick={() => setInput('')}>
                Clear
              </button>
            </header>
            <Editor value={input} onChange={setInput} marks={{}} label="URL input" placeholderText="Paste text or a URL here" wrap plain />
          </section>

          <section className="pane">
            <header className="pane-head">
              <h2>Output</h2>
              <span className="pane-status">{output ? `${output.length} characters` : ''}</span>
              <CopyButton text={output} />
            </header>
            <Editor value={output} onChange={() => {}} marks={{}} label="URL output" placeholderText="The result appears here" readOnly wrap plain />
          </section>
        </div>
      </div>
    </div>
  )
}
