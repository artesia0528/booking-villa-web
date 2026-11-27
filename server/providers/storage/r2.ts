import { Buffer } from 'node:buffer'
import type { StorageProvider } from './types'
import { signS3Request } from './r2-sign'
import { normalizeKey, validatePutInput } from './validate'

export type R2StorageConfig = {
  accountId: string
  accessKeyId: string
  secretAccessKey: string
  bucket: string
  publicBaseUrl: string
  region?: string
}

export function isR2StorageConfigured(config: Partial<R2StorageConfig>): config is R2StorageConfig {
  return Boolean(
    config.accountId
    && config.accessKeyId
    && config.secretAccessKey
    && config.bucket
    && config.publicBaseUrl
  )
}

export function createR2StorageProvider(config: R2StorageConfig): StorageProvider {
  const endpoint = `https://${config.accountId}.r2.cloudflarestorage.com`
  const host = new URL(endpoint).host
  const baseUrl = config.publicBaseUrl.replace(/\/+$/, '')
  const region = config.region || 'auto'
  const objectPath = (key: string) => `/${config.bucket}/${key.split('/').map(encodeURIComponent).join('/')}`

  return {
    async put(input) {
      validatePutInput(input)
      const key = normalizeKey(input.key)
      const path = objectPath(key)
      const signed = await signS3Request({
        accessKeyId: config.accessKeyId,
        secretAccessKey: config.secretAccessKey,
        region,
        method: 'PUT',
        path,
        host,
        data: input.data
      })
      const response = await fetch(`${endpoint}${path}`, {
        method: 'PUT',
        headers: {
          authorization: signed.authorization,
          'content-type': input.contentType,
          'x-amz-content-sha256': signed.payloadHash,
          'x-amz-date': signed.amzDate
        },
        body: Buffer.from(input.data),
        redirect: 'manual'
      })
      if (!response.ok) {
        throw new Error(`R2 upload failed: ${response.status}`)
      }
      return { key, url: `${baseUrl}/${key}`, contentType: input.contentType, size: input.data.byteLength }
    },
    async remove(key) {
      const path = objectPath(normalizeKey(key))
      const signed = await signS3Request({
        accessKeyId: config.accessKeyId,
        secretAccessKey: config.secretAccessKey,
        region,
        method: 'DELETE',
        path,
        host,
        data: new Uint8Array()
      })
      const response = await fetch(`${endpoint}${path}`, {
        method: 'DELETE',
        headers: {
          authorization: signed.authorization,
          'x-amz-content-sha256': signed.payloadHash,
          'x-amz-date': signed.amzDate
        },
        redirect: 'manual'
      })
      if (!response.ok && response.status !== 404) {
        throw new Error(`R2 delete failed: ${response.status}`)
      }
    },
    getUrl(key) {
      return `${baseUrl}/${normalizeKey(key)}`
    }
  }
}
