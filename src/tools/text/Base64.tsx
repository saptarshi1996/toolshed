import { useMemo, useState } from 'react'
import { CopyButton, PasteButton } from '../../components/ClipboardButtons'
import { Editor } from '../../components/Editor'
import { encodeBase64 } from '../../lib/textBase64'
import '../../components/ToolPage.css'

export function Base64() {
  const [input, setInput] = useState('')

  const output = useMemo(() => encodeBase64(input), [input])

  return (
    <div className="tool-page">
      <div className="tool-head">
        <h1>Text to Base64</h1>
      </div>
      <p className="tool-sub">Encode text as Base64. Everything is converted in your browser.</p>

      <div className="tool-work">
        <div className="panes">
          <section className="pane">
            <header className="pane-head">
              <h2>Text</h2>
              <span className="pane-status">{input ? `${input.length} characters` : ''}</span>
              <PasteButton onPaste={setInput} />
              <button className="link" disabled={input === ''} onClick={() => setInput('')}>
                Clear
              </button>
            </header>
            <Editor value={input} onChange={setInput} marks={{}} label="Text input" placeholderText="Type or paste text here" wrap />
          </section>

          <section className="pane">
            <header className="pane-head">
              <h2>Base64</h2>
              <span className="pane-status">{output ? `${output.length} characters` : ''}</span>
              <CopyButton text={output} />
            </header>
            <Editor
              value={output}
              onChange={() => {}}
              marks={{}}
              label="Base64 output"
              placeholderText="The Base64 appears here"
              readOnly
              wrap
            />
          </section>
        </div>
      </div>
    </div>
  )
}
