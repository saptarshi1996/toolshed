import { useMemo, useState } from 'react'
import { CopyButton, PasteButton } from '../../components/ClipboardButtons'
import { Editor } from '../../components/Editor'
import { decodeBase64 } from '../../lib/textBase64'
import '../../components/ToolPage.css'

export function Base64Decode() {
  const [input, setInput] = useState('')

  const result = useMemo(() => decodeBase64(input), [input])
  const error = !result.ok ? result.message : null
  const output = result.ok ? result.output : ''

  return (
    <div className="tool-page">
      <div className="tool-head">
        <h1>Base64 to Text</h1>
      </div>
      <p className="tool-sub">Decode Base64 back into text. Everything is converted in your browser.</p>

      <div className="tool-work">
        <div className="panes">
          <section className="pane">
            <header className="pane-head">
              <h2>Base64</h2>
              <span className={error ? 'pane-status pane-status-bad' : 'pane-status'}>
                {error ?? (input ? `${input.length} characters` : '')}
              </span>
              <PasteButton onPaste={setInput} />
              <button className="link" disabled={input === ''} onClick={() => setInput('')}>
                Clear
              </button>
            </header>
            <Editor value={input} onChange={setInput} marks={{}} label="Base64 input" placeholderText="Paste Base64 here" wrap />
          </section>

          <section className="pane">
            <header className="pane-head">
              <h2>Text</h2>
              <span className="pane-status">{output ? `${output.length} characters` : ''}</span>
              <CopyButton text={output} />
            </header>
            <Editor
              value={output}
              onChange={() => {}}
              marks={{}}
              label="Decoded output"
              placeholderText={error ? 'Fix the Base64 to see the text' : 'The text appears here'}
              readOnly
              wrap
            />
          </section>
        </div>
      </div>
    </div>
  )
}
