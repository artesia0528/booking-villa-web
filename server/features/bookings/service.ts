import { randomUUID } from 'node:crypto'
import { HOLD_MINUTES } from '../../../shared/constants'
import type { BookingRequestInput } from '../../../shared/schemas'
import type { BookingStatus, BookingSummary } from '../../../shared/types'
import { checkAvailability } from '../availability'
import { quoteStay } from '../pricing'
import {
  findBookingByCode,
  findBookingPriceLines,
  findBookingVilla,
  insertBooking,
  transitionBookingStatus
} from './repository'
import { BookingError } from './types'
import type { BookingRecord } from './repository'

const ALLOWED_SOURCES: Record<BookingStatus, BookingStatus[]> = {
  hold: [],
  pending_request: [],
  confirmed: ['hold', 'pending_request'],
  cancelled: ['hold', 'pending_request', 'confirmed'],
  expired: ['hold']
}

export function isConflict(error: unknown) {
  const code = (error as { code?: string }).code
    ?? (error as { cause?: { code?: string } }).cause?.code
    ?? ''

  return code === '23P01' || code === '23505'
}

function nightsBetween(checkIn: string, checkOut: string) {
  return Math.round((Date.parse(checkOut) - Date.parse(checkIn)) / 86_400_000)
}

function toSummary(record: BookingRecord, lines: BookingSummary['quote']['lines']): BookingSummary {
  return {
    code: record.code,
    status: record.status,
    source: record.source,
    villaId: record.villaId,
    villaSlug: record.villaSlug,
    checkIn: record.checkIn,
    checkOut: record.checkOut,
    adults: record.adults,
    children: record.children,
    totalIdr: record.totalIdr,
    holdExpiresAt: record.holdExpiresAt?.toISOString() ?? null,
    payment: record.paymentStatus
      ? {
        status: record.paymentStatus,
        checkoutUrl: record.paymentCheckoutUrl,
        expiresAt: record.paymentExpiresAt?.toISOString() ?? null
      }
      : null,
    quote: {
      villaId: record.villaId,
      checkIn: record.checkIn,
      checkOut: record.checkOut,
      adults: record.adults,
      children: record.children,
      nights: nightsBetween(record.checkIn, record.checkOut),
      currency: 'IDR',
      nightlyPrices: [],
      lines,
      accommodationIdr: record.subtotalIdr,
      feesIdr: record.feesIdr,
      discountIdr: record.discountIdr,
      taxIdr: record.taxIdr,
      totalIdr: record.totalIdr,
      isVerified: true
    }
  }
}

export async function createBooking(input: BookingRequestInput): Promise<BookingSummary> {
  const villa = await findBookingVilla(input.villaId)

  if (!villa || !villa.active) {
    throw new BookingError('Villa not found', 'booking_not_found')
  }

  if (input.adults > villa.maxAdults || input.children > villa.maxChildren) {
    throw new BookingError('Guest count exceeds villa capacity', 'booking_invalid')
  }

  const availability = await checkAvailability(input)

  if (!availability.available) {
    throw new BookingError('Dates are unavailable', 'booking_conflict')
  }

  const quote = await quoteStay(input)
  const status = input.source === 'website' ? 'hold' : 'pending_request'
  const holdExpiresAt = status === 'hold' ? new Date(Date.now() + HOLD_MINUTES * 60_000) : null

  try {
    const booking = await insertBooking({
      ...input,
      code: randomUUID(),
      status,
      holdExpiresAt,
      quote
    })

    return {
      code: booking.code,
      status: booking.status,
      source: booking.source,
      villaId: booking.villaId,
      villaSlug: villa.slug,
      checkIn: booking.checkIn,
      checkOut: booking.checkOut,
      adults: booking.adults,
      children: booking.children,
      totalIdr: quote.totalIdr,
      holdExpiresAt: holdExpiresAt?.toISOString() ?? null,
      payment: null,
      quote
    }
  } catch (error) {
    if (isConflict(error)) {
      throw new BookingError('Dates are unavailable', 'booking_conflict')
    }

    throw error
  }
}

export async function getBooking(code: string): Promise<BookingSummary> {
  const [record, lines] = await Promise.all([
    findBookingByCode(code),
    findBookingPriceLines(code)
  ])

  if (!record) {
    throw new BookingError('Booking not found', 'booking_not_found')
  }

  return toSummary(record, lines)
}

export async function transitionBooking(code: string, to: BookingStatus) {
  const booking = await transitionBookingStatus(code, to, ALLOWED_SOURCES[to])

  if (!booking) {
    throw new BookingError('Invalid booking transition', 'booking_transition_invalid')
  }

  return booking
}
