import { webcrypto } from 'node:crypto'

const encoder = new TextEncoder()
const hmacAlgorithm = { name: 'HMAC', hash: 'SHA-256' }

function toHex(bytes: Uint8Array) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
}

async function sha256(value: string | Uint8Array) {
  const data = typeof value === 'string' ? encoder.encode(value) : value
  return new Uint8Array(await webcrypto.subtle.digest('SHA-256', data as unknown as NodeJS.BufferSource))
}

async function hmac(key: Uint8Array, value: string) {
  const imported = await webcrypto.subtle.importKey('raw', key as unknown as NodeJS.BufferSource, hmacAlgorithm, false, ['sign'])
  return new Uint8Array(await webcrypto.subtle.sign('HMAC', imported, encoder.encode(value)))
}

export type SignS3RequestInput = {
  accessKeyId: string
  secretAccessKey: string
  region: string
  method: 'PUT' | 'DELETE'
  path: string
  host: string
  data: Uint8Array
  amzDate?: string
}

export async function signS3Request(input: SignS3RequestInput) {
  const amzDate = input.amzDate ?? new Date().toISOString().replace(/[:-]|\.\d{3}/g, '')
  const shortDate = amzDate.slice(0, 8)
  const payloadHash = toHex(await sha256(input.data))
  const signedHeaders = 'host;x-amz-content-sha256;x-amz-date'
  const canonicalHeaders = `host:${input.host}\nx-amz-content-sha256:${payloadHash}\nx-amz-date:${amzDate}\n`
  const canonicalRequest = [input.method, input.path, '', canonicalHeaders, signedHeaders, payloadHash].join('\n')
  const scope = `${shortDate}/${input.region}/s3/aws4_request`
  const stringToSign = ['AWS4-HMAC-SHA256', amzDate, scope, toHex(await sha256(canonicalRequest))].join('\n')
  const dateKey = await hmac(encoder.encode(`AWS4${input.secretAccessKey}`), shortDate)
  const regionKey = await hmac(dateKey, input.region)
  const serviceKey = await hmac(regionKey, 's3')
  const signingKey = await hmac(serviceKey, 'aws4_request')
  const signature = toHex(await hmac(signingKey, stringToSign))
  const authorization = `AWS4-HMAC-SHA256 Credential=${input.accessKeyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`

  return { amzDate, authorization, payloadHash }
}
