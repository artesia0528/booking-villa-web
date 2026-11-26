import type { PaymentCheckout, PaymentStatus } from '../../../shared/types'
import type { ProviderWebhookEvent } from '../../providers/payment'

export interface PaymentWebhookEvent extends ProviderWebhookEvent {
  paymentId: string
}

export type CheckoutResponse = PaymentCheckout

export interface PaymentEventResult {
  handled: boolean
  providerReference: string
  status: PaymentStatus
}

export type PaymentErrorCode =
  | 'payment_not_found'
  | 'payment_invalid_state'
  | 'payment_provider_error'
  | 'payment_webhook_invalid'

export class PaymentError extends Error {
  constructor(message: string, readonly code: PaymentErrorCode) {
    super(message)
    this.name = 'PaymentError'
  }
}
