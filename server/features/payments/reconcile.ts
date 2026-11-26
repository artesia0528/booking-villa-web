import { getPaymentProvider, type PaymentProvider } from '../../providers/payment'
import { findPaymentByReference, listDuePayments } from './repository'
import { processPaymentEvent } from './webhook'
import type { PaymentEventResult } from './types'

export async function reconcilePayment(
  reference: string,
  provider: PaymentProvider = getPaymentProvider()
): Promise<PaymentEventResult | null> {
  const payment = await findPaymentByReference(reference)

  if (!payment || payment.status !== 'pending') {
    return null
  }

  const status = await provider.getStatus(reference, payment.providerPaymentId)

  if (status === 'pending') {
    return null
  }

  return processPaymentEvent({
    providerEventId: `reconcile:${reference}:${status}`,
    providerReference: reference,
    providerPaymentId: payment.providerPaymentId,
    eventType: 'reconcile',
    status,
    reference: `villa-${payment.bookingCode}`,
    amountIdr: payment.amountIdr,
    currency: 'IDR',
    payload: {}
  })
}

export async function reconcileDuePayments(
  provider: PaymentProvider = getPaymentProvider(),
  limit = 50
) {
  const payments = await listDuePayments(limit)
  const results: PaymentEventResult[] = []

  for (const payment of payments) {
    const result = await reconcilePayment(payment.providerReference, provider)

    if (result) {
      results.push(result)
    }
  }

  return results
}
