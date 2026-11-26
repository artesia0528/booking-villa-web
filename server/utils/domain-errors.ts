import { createError } from 'h3'
import { BookingError, type BookingErrorCode } from '../features/bookings'
import { PaymentError, type PaymentErrorCode } from '../features/payments'
import { QuoteError } from '../features/pricing'
import { PaymentProviderError } from '../providers/payment'

const BOOKING_STATUS: Record<BookingErrorCode, number> = {
  booking_conflict: 409,
  booking_invalid: 422,
  booking_not_found: 404,
  booking_transition_invalid: 409
}

const PAYMENT_STATUS: Record<PaymentErrorCode, number> = {
  payment_not_found: 404,
  payment_invalid_state: 409,
  payment_provider_error: 502,
  payment_webhook_invalid: 401
}

export function throwDomainError(error: unknown): never {
  if (error instanceof BookingError) {
    throw createError({
      statusCode: BOOKING_STATUS[error.code],
      statusMessage: error.message,
      data: { code: error.code }
    })
  }

  if (error instanceof QuoteError) {
    throw createError({
      statusCode: 422,
      statusMessage: error.message,
      data: { code: error.code }
    })
  }

  if (error instanceof PaymentError) {
    throw createError({
      statusCode: PAYMENT_STATUS[error.code],
      statusMessage: error.message,
      data: { code: error.code }
    })
  }

  if (error instanceof PaymentProviderError) {
    throw createError({
      statusCode: error.code === 'invalid_webhook' ? 401 : 502,
      statusMessage: error.message,
      data: { code: error.code }
    })
  }

  throw error
}
