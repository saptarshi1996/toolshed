export const ALGORITHMS = ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'] as const

export type Hashes = Array<[algorithm: string, hex: string]>

/** Hashes the UTF-8 bytes of `text` with each algorithm. Needs a secure context (HTTPS or localhost). */
export function hashText(text: string): Promise<Hashes> {
  const bytes = new TextEncoder().encode(text)
  return Promise.all(
    ALGORITHMS.map(async (algorithm) => {
      const digest = await crypto.subtle.digest(algorithm, bytes)
      const hex = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
      return [algorithm, hex] as [string, string]
    }),
  )
}
