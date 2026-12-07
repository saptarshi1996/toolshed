import { useEffect, useState } from 'react'
import { PasteButton } from '../../components/ClipboardButtons'
import { Editor } from '../../components/Editor'
import { ValueList } from '../../components/ValueList'
import { hashText, type Hashes } from '../../lib/hash'
import '../../components/ToolPage.css'
import '../../components/ValueList.css'

export function Hash() {
  const [input, setInput] = useState('')
  // Remembers which text was hashed, so digests of older text are never shown against newer input.
  const [done, setDone] = useState<{ input: string; hashes: Hashes | null } | null>(null)

  useEffect(() => {
    let stale = false
    hashText(input).then(
      (hashes) => !stale && setDone({ input, hashes }),
      () => !stale && setDone({ input, hashes: null }),
    )
    return () => {
      stale = true
    }
  }, [input])

  const current = done && done.input === input ? done : null

  return (
    <div className="tool-page">
      <div className="tool-head">
        <h1>Hash Text</h1>
      </div>
      <p className="tool-sub">SHA digests of your text as UTF-8, computed in your browser.</p>

      <div className="tool-work">
        <section className="pane pane-fill">
          <header className="pane-head">
            <h2>Text</h2>
            <span className="pane-status">{input ? `${input.length} characters` : 'Empty text'}</span>
            <PasteButton onPaste={setInput} />
            <button className="link" disabled={input === ''} onClick={() => setInput('')}>
              Clear
            </button>
          </header>
          <Editor value={input} onChange={setInput} marks={{}} label="Text input" placeholderText="Type or paste text here" wrap plain />
        </section>

        <section className="card" style={{ flex: 'none' }}>
          {current && !current.hashes ? (
            <p className="field-note field-note-bad" role="alert" style={{ paddingTop: 12 }}>
              This browser only allows hashing on HTTPS or localhost.
            </p>
          ) : (
            <ValueList values={current?.hashes ?? []} />
          )}
        </section>
      </div>
    </div>
  )
}
