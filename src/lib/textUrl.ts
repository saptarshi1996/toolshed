export type UrlMode = 'encode' | 'decode'
/** `component` is one value, such as a query parameter; `url` is a whole address, whose separators are kept. */
export type UrlScope = 'component' | 'url'

export type UrlResult = { ok: true; output: string } | { ok: false; message: string }

export function convertUrl(input: string, mode: UrlMode, scope: UrlScope): UrlResult {
  const convert =
    mode === 'encode'
      ? scope === 'component'
        ? encodeURIComponent
        : encodeURI
      : scope === 'component'
        ? decodeURIComponent
        : decodeURI
  try {
    return { ok: true, output: convert(input) }
  } catch {
    // Both directions throw URIError: on half of a surrogate pair, or on a broken % sequence.
    return {
      ok: false,
      message: mode === 'encode' ? 'The text has a broken character that cannot be encoded' : 'Not a valid encoded string: check each % sequence',
    }
  }
}
