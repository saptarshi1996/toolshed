/** Encodes text as Base64 using its UTF-8 bytes, so any character is safe. */
export function encodeBase64(text: string): string {
  const bytes = new TextEncoder().encode(text)
  let binary = ''
  const chunk = 0x8000
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk))
  }
  return btoa(binary)
}

export type DecodeResult = { ok: true; output: string } | { ok: false; message: string }

/** Decodes Base64 (standard or URL-safe, padding optional) into UTF-8 text. */
export function decodeBase64(input: string): DecodeResult {
  const clean = input.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/')
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(clean)) return { ok: false, message: 'Not valid Base64' }
  const body = clean.replace(/=+$/, '')
  if (body.length % 4 === 1) return { ok: false, message: 'Not valid Base64' }
  try {
    const binary = atob(body + '='.repeat((4 - (body.length % 4)) % 4))
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
    return { ok: true, output: new TextDecoder('utf-8', { fatal: true }).decode(bytes) }
  } catch {
    return { ok: false, message: 'Decoded bytes are not valid UTF-8 text' }
  }
}
