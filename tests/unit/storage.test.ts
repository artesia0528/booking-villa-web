import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, describe, expect, it } from 'vitest'
import { createLocalStorageProvider, createStorageProvider, isR2StorageConfigured } from '../../server/providers/storage'
import { signS3Request } from '../../server/providers/storage/r2-sign'

const root = await mkdtemp(join(tmpdir(), 'villa-storage-'))
const local = createLocalStorageProvider(root)
const data = new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"/>')

afterAll(async () => {
  await rm(root, { recursive: true, force: true })
})

describe('storage providers', () => {
  it('writes local assets under the public root', async () => {
    const stored = await local.put({ key: 'villas/exterior.svg', data, contentType: 'image/svg+xml' })

    expect(stored.url).toBe('/villas/exterior.svg')
    expect(await readFile(join(root, 'villas/exterior.svg'), 'utf8')).toContain('<svg')
  })

  it('rejects unsafe keys and unsupported types', async () => {
    await expect(local.put({ key: '../secret.svg', data, contentType: 'image/svg+xml' })).rejects.toThrow('Invalid media key')
    await expect(local.put({ key: 'villas/exterior.gif', data, contentType: 'image/gif' })).rejects.toThrow('Invalid media key')
  })

  it('selects R2 only when every setting exists', () => {
    const config = {
      accountId: 'account',
      accessKeyId: 'key',
      secretAccessKey: 'secret',
      bucket: 'villas',
      publicBaseUrl: 'https://cdn.example.com'
    }

    expect(isR2StorageConfigured(config)).toBe(true)
    expect(createStorageProvider(config).getUrl('villas/exterior.svg')).toBe('https://cdn.example.com/villas/exterior.svg')
    expect(createStorageProvider({ accountId: 'account' }).getUrl('villas/exterior.svg')).toBe('/villas/exterior.svg')
  })

  it('signs S3 requests with a deterministic scope', async () => {
    const signed = await signS3Request({
      accessKeyId: 'key',
      secretAccessKey: 'secret',
      region: 'auto',
      method: 'PUT',
      path: '/villas/exterior.svg',
      host: 'account.r2.cloudflarestorage.com',
      data,
      amzDate: '20261127T000000Z'
    })

    expect(signed.authorization).toContain('Credential=key/20261127/auto/s3/aws4_request')
    expect(signed.payloadHash).toMatch(/^[a-f0-9]{64}$/)
  })
})
