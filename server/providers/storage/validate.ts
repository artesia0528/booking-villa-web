const allowedTypes = new Set(['image/svg+xml', 'image/png', 'image/jpeg', 'image/webp'])
const keyPattern = /^[a-zA-Z0-9][a-zA-Z0-9/_-]*\.(svg|png|jpe?g|webp)$/
const maxBytes = 10 * 1024 * 1024

export type PutInput = { key: string; data: Uint8Array; contentType: string }

export function normalizeKey(key: string) {
  const value = key.replace(/^\/+/, '')
  if (!keyPattern.test(value)) {
    throw new Error('Invalid media key')
  }
  return value
}

export function validatePutInput(input: PutInput) {
  normalizeKey(input.key)
  if (!allowedTypes.has(input.contentType)) {
    throw new Error('Unsupported media type')
  }
  if (input.data.byteLength === 0 || input.data.byteLength > maxBytes) {
    throw new Error('Invalid media size')
  }
  return input
}
