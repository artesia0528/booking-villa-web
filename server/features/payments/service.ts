import type { LocaleCode } from '../../../shared/types'
import { transitionBooking } from '../bookings'
import { getPaymentProvider, type PaymentProvider } from '../../providers/payment'
import {
  findBookingForPayment,
  findPaymentByBookingCode,
  findPaymentByBookingId,
  findPaymentByReference,
  insertPayment
} from './repository'
import { PaymentError, type CheckoutResponse } from './types'

function isUniqueConflict(error: unknown) {
  return (error as { code?: string }).code === '23505'
}

function toCheckoutResponse(payment: {
  bookingCode: string
  providerReference: string
  checkoutUrl: string | null
  status: CheckoutResponse['status']
  expiresAt: Date | null
}): CheckoutResponse {
  return {
    code: payment.bookingCode,
    providerReference: payment.providerReference,
    checkoutUrl: payment.checkoutUrl,
    status: payment.status,
    expiresAt: payment.expiresAt?.toISOString() ?? null
  }
}

function getSiteUrl() {
  return String(useRuntimeConfig().public.siteUrl)
}

function buildIntent(
  bookingCode: string,
  amount: number,
  locale: LocaleCode,
  expiresAt: Date,
  configuredSiteUrl: string
) {
  const siteUrl = configuredSiteUrl.replace(/\/$/, '')
  const bookingUrl = `${siteUrl}/${locale}/booking/${bookingCode}`

  return {
    bookingId: bookingCode,
    reference: `villa-${bookingCode}`,
    amount,
    currency: 'IDR' as const,
    locale,
    successUrl: `${bookingUrl}?payment=success`,
    failureUrl: `${bookingUrl}?payment=cancel`,
    expiresAt: expiresAt.toISOString()
  }
}

export async function createCheckout(
  code: string,
  locale: LocaleCode,
  provider: PaymentProvider = getPaymentProvider(),
  siteUrl: string = getSiteUrl()
): Promise<CheckoutResponse> {
  const booking = await findBookingForPayment(code)

  if (!booking) {
    throw new PaymentError('Booking not found', 'payment_not_found')
  }

  if (booking.status !== 'hold') {
    throw new PaymentError('Booking is not awaiting payment', 'payment_invalid_state')
  }

  const expiresAt = booking.holdExpiresAt

  if (!expiresAt || expiresAt.getTime() <= Date.now()) {
    await transitionBooking(code, 'expired')
    throw new PaymentError('Booking hold has expired', 'payment_invalid_state')
  }

  const existing = await findPaymentByBookingId(booking.id)

  if (existing?.checkoutUrl && existing.status === 'pending') {
    return toCheckoutResponse(existing)
  }

  const result = await provider.createPayment(buildIntent(code, booking.totalIdr, locale, expiresAt, siteUrl))

  try {
    await insertPayment({
      bookingId: booking.id,
      providerReference: result.providerReference,
      providerPaymentId: result.providerPaymentId,
      amountIdr: booking.totalIdr,
      checkoutUrl: result.checkoutUrl,
      expiresAt: result.expiresAt ? new Date(result.expiresAt) : expiresAt
    })
  } catch (error) {
    if (!isUniqueConflict(error)) throw error
  }

  const payment = await findPaymentByReference(result.providerReference)

  if (!payment) {
    throw new PaymentError('Payment record is unavailable', 'payment_provider_error')
  }

  return toCheckoutResponse(payment)
}

export async function getCheckout(code: string): Promise<CheckoutResponse> {
  const payment = await findPaymentByBookingCode(code)

  if (payment) return toCheckoutResponse(payment)

  const booking = await findBookingForPayment(code)

  if (!booking) {
    throw new PaymentError('Booking not found', 'payment_not_found')
  }

  return {
    code,
    providerReference: '',
    checkoutUrl: null,
    status: 'pending',
    expiresAt: booking.holdExpiresAt?.toISOString() ?? null
  }
}
