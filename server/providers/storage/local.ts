import { mkdir, unlink, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import type { StorageProvider } from './types'
import { normalizeKey, validatePutInput } from './validate'

export function createLocalStorageProvider(publicDir = resolve(process.cwd(), 'public')): StorageProvider {
  const root = resolve(publicDir)
  const filePath = (key: string) => resolve(root, normalizeKey(key))

  return {
    async put(input) {
      validatePutInput(input)
      const key = normalizeKey(input.key)
      const path = filePath(key)
      if (!path.startsWith(`${root}/`)) {
        throw new Error('Invalid media key')
      }
      await mkdir(dirname(path), { recursive: true })
      await writeFile(path, input.data)
      return { key, url: `/${key}`, contentType: input.contentType, size: input.data.byteLength }
    },
    async remove(key) {
      await unlink(filePath(key)).catch(() => undefined)
    },
    getUrl(key) {
      return `/${normalizeKey(key)}`
    }
  }
}
