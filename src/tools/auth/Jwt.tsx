import { useMemo, useState } from 'react'
import { CopyButton, PasteButton } from '../../components/ClipboardButtons'
import { Editor } from '../../components/Editor'
import { decodeJwt, type JwtStatus } from '../../lib/jwt'
import '../../components/ToolPage.css'
import './Jwt.css'

const STATUS: Record<JwtStatus, string> = {
  active: 'Not expired',
  expired: 'Expired',
  'not-yet-valid': 'Not valid yet',
  'no-expiry': 'No expiry',
}

export function Jwt() {
  const [input, setInput] = useState('')

  const result = useMemo(() => decodeJwt(input), [input])
  const error = !result.ok && !result.empty ? result.message : null
  const header = result.ok ? result.header : ''
  const payload = result.ok ? result.payload : ''

  return (
    <div className="tool-page">
      <div className="tool-head">
        <h1>Decode JWT</h1>
      </div>
      <p className="tool-sub">
        Read the header and payload of a token. It stays in your browser, and the signature is not verified.
      </p>

      <div className="tool-work">
        <div className="panes">
          <section className="pane">
            <header className="pane-head">
              <h2>Token</h2>
              <span className={error ? 'pane-status pane-status-bad' : 'pane-status'}>{error ? 'Not a valid JWT' : ''}</span>
              <PasteButton onPaste={setInput} />
              <button className="link" disabled={input === ''} onClick={() => setInput('')}>
                Clear
              </button>
            </header>
            {error && (
              <p className="jwt-error" role="alert">
                {error}
              </p>
            )}
            <Editor value={input} onChange={setInput} marks={{}} label="Token input" placeholderText="Paste a JWT here" wrap plain />
          </section>

          <div className="jwt-output">
            <section className="pane jwt-header">
              <header className="pane-head">
                <h2>Header</h2>
                <span className="pane-status" />
                <CopyButton text={header} />
              </header>
              <Editor value={header} onChange={() => {}} marks={{}} label="Header output" readOnly wrap />
            </section>

            <section className="pane jwt-payload">
              <header className="pane-head">
                <h2>Payload</h2>
                <span className="pane-status" />
                <CopyButton text={payload} />
              </header>
              {result.ok && (
                <div className="jwt-claims">
                  <span className={`jwt-status jwt-status-${result.status}`}>{STATUS[result.status]}</span>
                  <dl>
                    {result.times.map((t) => (
                      <div key={t.claim}>
                        <dt>{t.label}</dt>
                        <dd title={t.date.toISOString()}>{t.date.toLocaleString()}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              <Editor value={payload} onChange={() => {}} marks={{}} label="Payload output" readOnly wrap />
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
