import { useState } from 'react'
import { CopyButton } from '../../components/ClipboardButtons'
import { Editor } from '../../components/Editor'
import { Segmented } from '../../components/Segmented'
import { generateUuids, type UuidVersion } from '../../lib/uuid'
import '../../components/ToolPage.css'
import '../../components/ValueList.css'

const MAX = 1000

export function Uuid() {
  const [version, setVersion] = useState<UuidVersion>('v4')
  const [count, setCount] = useState('5')
  const [ids, setIds] = useState(() => generateUuids('v4', 5))

  const amount = Math.min(MAX, Math.max(1, Math.floor(Number(count)) || 1))
  const output = ids.join('\n')

  function changeVersion(next: UuidVersion) {
    setVersion(next)
    setIds(generateUuids(next, amount))
  }

  return (
    <div className="tool-page">
      <div className="tool-head">
        <h1>Generate UUIDs</h1>
        <div className="tool-options">
          <Segmented
            label="Version"
            value={version}
            options={[
              ['v4', 'Version 4'],
              ['v7', 'Version 7'],
            ]}
            onChange={changeVersion}
          />
        </div>
      </div>
      <p className="tool-sub">Version 4 is fully random. Version 7 starts with the time, so the IDs sort in the order made.</p>

      <div className="tool-work">
        <section className="pane pane-fill">
          <header className="pane-head">
            <h2>UUIDs</h2>
            <span className="pane-status">{ids.length} generated</span>
            <input
              className="field field-count"
              type="number"
              min={1}
              max={MAX}
              aria-label="How many"
              value={count}
              onChange={(e) => setCount(e.target.value)}
              onBlur={() => setCount(String(amount))}
            />
            <button className="link link-primary" onClick={() => setIds(generateUuids(version, amount))}>
              Generate
            </button>
            <CopyButton text={output} />
          </header>
          <Editor value={output} onChange={() => {}} marks={{}} label="UUID output" readOnly plain />
        </section>
      </div>
    </div>
  )
}
