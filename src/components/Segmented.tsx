interface Props<T extends string> {
  /** Accessible name of the whole group. */
  label: string
  value: T
  options: Array<[value: T, text: string]>
  onChange: (value: T) => void
}

/** A row of buttons for picking one of a few modes. Styled in ToolPage.css, for use in a tool's header. */
export function Segmented<T extends string>({ label, value, options, onChange }: Props<T>) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map(([id, text]) => (
        <button key={id} type="button" aria-pressed={id === value} onClick={() => onChange(id)}>
          {text}
        </button>
      ))}
    </div>
  )
}
