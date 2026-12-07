const paths = {
  // Two arrows pointing opposite ways: two documents set side by side.
  compare: (
    <>
      <path d="M3 5h9.5M10 2.5 12.5 5 10 7.5" />
      <path d="M13 11H3.5M6 8.5 3.5 11 6 13.5" />
    </>
  ),
  // Opening quote marks: text turned into a string.
  stringify: (
    <>
      <path d="M3 7.5V11h3.5V7.5H4.5c0-1.4.7-2.2 2-2.5" />
      <path d="M9.5 7.5V11H13V7.5h-2c0-1.4.7-2.2 2-2.5" />
    </>
  ),
  // Closing quote marks: a string turned back into a document.
  parse: (
    <>
      <path d="M3 5h3.5v3.5H4.5c0 1.4.7 2.2 2 2.5" />
      <path d="M9.5 5H13v3.5h-2c0 1.4.7 2.2 2 2.5" />
    </>
  ),
  // A small table: rows and columns.
  csv: (
    <>
      <rect x="2.5" y="3" width="11" height="10" rx="1.5" />
      <path d="M2.5 6.5h11M6.5 3v10" />
    </>
  ),
  // Angle brackets around a dot: text turned into encoded data.
  base64: (
    <>
      <path d="M5.5 4 2 8l3.5 4M10.5 4 14 8l-3.5 4" />
      <path d="M8 7.5v1" />
    </>
  ),
  // Angle brackets around a dot, pointing back: encoded data turned into text.
  decode: (
    <>
      <path d="M5.5 4 2 8l3.5 4M10.5 4 14 8l-3.5 4" />
      <path d="M6.5 8h3" />
    </>
  ),
  // A key: what a token unlocks.
  jwt: (
    <>
      <circle cx="5" cy="8" r="2.75" />
      <path d="M7.75 8H14M11.5 8v2.5M14 8v2" />
    </>
  ),
  // Indented lines: a tidied document.
  format: <path d="M2.5 3.5h11M5.5 6.5h8M5.5 9.5h6M2.5 12.5h11" />,
  // A clock face.
  clock: (
    <>
      <circle cx="8" cy="8" r="5.5" />
      <path d="M8 5v3l2 1.5" />
    </>
  ),
  // Two links of a chain.
  url: (
    <>
      <path d="M7 5.5 8.5 4a2.5 2.5 0 0 1 3.5 3.5L10.5 9" />
      <path d="M9 10.5 7.5 12A2.5 2.5 0 0 1 4 8.5L5.5 7M6.5 9.5l3-3" />
    </>
  ),
  // A die: something made at random.
  uuid: (
    <>
      <rect x="2.5" y="2.5" width="11" height="11" rx="2.5" />
      <path d="M5.5 5.5h.01M8 8h.01M10.5 10.5h.01" />
    </>
  ),
  // A number sign: a digest.
  hash: <path d="M6.5 2.5 5 13.5M11 2.5 9.5 13.5M3 6h10.5M2.5 10H13" />,
  // Braces: rows turned into a document.
  braces: (
    <>
      <path d="M6 2.5c-3 0-1 5.5-3.5 5.5C5 8 3 13.5 6 13.5" />
      <path d="M10 2.5c3 0 1 5.5 3.5 5.5C11 8 13 13.5 10 13.5" />
    </>
  ),
}

export type IconName = keyof typeof paths

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
