import { CopyButton } from './ClipboardButtons'
import './ValueList.css'

/** Named results, one per line, each with its own Copy button. */
export function ValueList({ values }: { values: Array<[label: string, value: string]> }) {
  return (
    <ul className="values">
      {values.map(([label, value]) => (
        <li key={label}>
          <span className="values-label">{label}</span>
          <output aria-label={label}>{value}</output>
          <CopyButton text={value} />
        </li>
      ))}
    </ul>
  )
}
