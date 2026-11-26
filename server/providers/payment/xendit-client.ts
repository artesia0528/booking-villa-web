import { timingSafeEqual } from 'node:crypto'
import type { ZodType } from 'zod'
import type { PaymentStatus } from '../../../shared/types'
import { PaymentProviderError } from './types'
import { xenditPaymentSchema, xenditSessionSchema } from './xendit-schemas'

export interface XenditConfig {
  secretKey: string
  webhookToken: string
  apiBase?: string
  apiVersion?: string
}

export type SessionResponse = ReturnType<typeof xenditSessionSchema.parse>
export type PaymentResponse = ReturnType<typeof xenditPaymentSchema.parse>

export function secureEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left)
  const rightBuffer = Buffer.from(right)

  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer)
}

export function mapSessionStatus(status: SessionResponse['status']): PaymentStatus {
  if (status === 'COMPLETED') return 'paid'
  if (status === 'EXPIRED' || status === 'CANCELED') return 'expired'
  return 'pending'
}

export function mapPaymentStatus(status: PaymentResponse['status']): PaymentStatus {
  if (status === 'SUCCEEDED') return 'paid'
  if (status === 'FAILED') return 'failed'
  if (status === 'EXPIRED' || status === 'CANCELED') return 'expired'
  return 'pending'
}

export async function request<T extends ZodType>(
  config: XenditConfig,
  path: string,
  schema: T,
  init: RequestInit = {}
): Promise<T['_output']> {
  if (!config.secretKey) {
    throw new PaymentProviderError('Xendit secret key is missing', 'provider_error')
  }

  const headers = new Headers(init.headers)
  headers.set('Authorization', `Basic ${Buffer.from(`${config.secretKey}:`).toString('base64')}`)

  const response = await fetch(`${config.apiBase ?? 'https://api.xendit.co'}${path}`, {
    ...init,
    headers,
    signal: AbortSignal.timeout(10_000)
  })

  if (!response.ok) {
    throw new PaymentProviderError(`Xendit request failed with ${response.status}`, 'provider_error')
  }

  return schema.parse(JSON.parse(await response.text()) as unknown)
}

export function getSession(config: XenditConfig, reference: string) {
  return request(config, `/sessions/${encodeURIComponent(reference)}`, xenditSessionSchema)
}

export function getPayment(config: XenditConfig, paymentId: string) {
  return request(config, `/v3/payments/${encodeURIComponent(paymentId)}`, xenditPaymentSchema, {
    headers: { 'api-version': config.apiVersion ?? '2024-11-11' }
  })
}
