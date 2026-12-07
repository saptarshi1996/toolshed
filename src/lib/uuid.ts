export type UuidVersion = 'v4' | 'v7'

function format(bytes: Uint8Array) {
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
}

/**
 * Makes `count` UUIDs as RFC 9562 describes. Version 4 is random. Version 7 starts with the time in
 * milliseconds followed by a counter, so a batch sorts in the order it was made.
 * Uses `getRandomValues`, which unlike `randomUUID` also works on a page served over plain HTTP.
 */
export function generateUuids(version: UuidVersion, count: number, now = Date.now()): string[] {
  let time = now
  // 12-bit counter, started in its lower half to leave room to count up.
  let counter = crypto.getRandomValues(new Uint16Array(1))[0] & 0x7ff

  return Array.from({ length: count }, () => {
    const bytes = crypto.getRandomValues(new Uint8Array(16))
    if (version === 'v7') {
      if (counter > 0xfff) {
        time++
        counter = 0
      }
      for (let i = 0; i < 6; i++) bytes[i] = Math.floor(time / 2 ** (8 * (5 - i))) % 256
      bytes[6] = counter >> 8
      bytes[7] = counter & 0xff
      counter++
    }
    bytes[6] = (bytes[6] & 0x0f) | (version === 'v7' ? 0x70 : 0x40)
    bytes[8] = (bytes[8] & 0x3f) | 0x80
    return format(bytes)
  })
}
