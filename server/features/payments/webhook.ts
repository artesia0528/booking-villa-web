import { transitionBookingStatusWith } from '../bookings'
import type { ProviderWebhookEvent } from '../../providers/payment'
import { db } from '../../db'
import {
  findPaymentByReference,
  recordPaymentEvent,
  updatePaymentStatus
} from './repository'
import type { PaymentTransaction } from './repository'
import { PaymentError, type PaymentEventResult, type PaymentWebhookEvent } from './types'

function matchesPayment(event: ProviderWebhookEvent, payment: { amountIdr: number; bookingCode: string }) {
  return event.amountIdr === payment.amountIdr
    && event.currency === 'IDR'
    && event.reference === `villa-${payment.bookingCode}`
}

async function applyPaidEvent(
  tx: PaymentTransaction,
  event: PaymentWebhookEvent,
  paymentId: string,
  bookingCode: string
) {
  await updatePaymentStatus(tx, paymentId, 'paid', event.providerPaymentId)
  await transitionBookingStatusWith(tx, bookingCode, 'confirmed', ['hold', 'pending_request'])
}

async function applyFailedEvent(
  tx: PaymentTransaction,
  event: PaymentWebhookEvent,
  paymentId: string,
  bookingCode: string
) {
  const status = event.status === 'expired' ? 'expired' : 'failed'
  await updatePaymentStatus(tx, paymentId, status, event.providerPaymentId)
  await transitionBookingStatusWith(tx, bookingCode, 'expired', ['hold'])
}

async function applyEvent(tx: PaymentTransaction, event: PaymentWebhookEvent, paymentId: string, bookingCode: string) {
  if (event.status === 'paid') {
    await applyPaidEvent(tx, event, paymentId, bookingCode)
    return
  }

  if (event.status === 'expired' || event.status === 'failed') {
    await applyFailedEvent(tx, event, paymentId, bookingCode)
  }
}

export async function processPaymentEvent(event: ProviderWebhookEvent): Promise<PaymentEventResult> {
  const payment = await findPaymentByReference(event.providerReference)

  if (!payment) {
    return { handled: false, providerReference: event.providerReference, status: event.status }
  }

  if (!matchesPayment(event, payment)) {
    throw new PaymentError('Payment event details do not match the booking', 'payment_provider_error')
  }

  const withPaymentId = { ...event, paymentId: payment.id }
  const handled = await db.transaction(async (tx) => {
    const inserted = await recordPaymentEvent(tx, withPaymentId)

    if (inserted) {
      await applyEvent(tx, withPaymentId, payment.id, payment.bookingCode)
    }

    return inserted
  })

  return { handled, providerReference: event.providerReference, status: event.status }
}
