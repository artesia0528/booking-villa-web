import type { PaymentIntent, PaymentResult, PaymentStatus } from '../../../shared/types'

export interface HandleWebhookInput {
  headers: Headers
  payload: unknown
}

export interface ProviderWebhookEvent {
  providerEventId: string
  providerReference: string
  providerPaymentId: string | null
  eventType: string
  status: PaymentStatus
  reference: string
  amountIdr: number
  currency: 'IDR'
  payload: Record<string, unknown>
}

export interface PaymentProvider {
  createPayment(input: PaymentIntent): Promise<PaymentResult>
  handleWebhook(input: HandleWebhookInput): Promise<ProviderWebhookEvent>
  getStatus(providerReference: string, providerPaymentId?: string | null): Promise<PaymentStatus>
  expirePayment(providerReference: string): Promise<void>
}

export type PaymentProviderErrorCode = 'invalid_webhook' | 'provider_error'

export class PaymentProviderError extends Error {
  constructor(message: string, readonly code: PaymentProviderErrorCode) {
    super(message)
    this.name = 'PaymentProviderError'
  }
}
