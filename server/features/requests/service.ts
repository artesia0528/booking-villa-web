import { randomUUID } from 'node:crypto'
import type { ContactRequestInput } from '../../../shared/schemas'
import type { BookingRequestSummary, Quote } from '../../../shared/types'
import { db } from '../../db'
import { bookingRequests } from '../../db/schema'
import { findBookingVilla } from '../bookings/repository'
import { BookingError } from '../bookings/types'
import { quoteStay } from '../pricing'

const REQUEST_TTL_MS = 7 * 24 * 60 * 60 * 1000

type RequestRow = typeof bookingRequests.$inferSelect

function toSummary(row: RequestRow): BookingRequestSummary {
  return {
    code: row.code,
    villaId: row.villaId,
    locale: row.locale,
    source: row.source,
    status: row.status,
    checkIn: row.checkIn,
    checkOut: row.checkOut,
    adults: row.adults,
    children: row.children,
    guestName: row.guestName,
    guestEmail: row.guestEmail,
    guestPhone: row.guestPhone,
    message: row.message,
    quoteReference: row.quoteReference,
    totalIdr: row.totalIdr,
    isVerified: row.isVerified,
    expiresAt: row.expiresAt?.toISOString() ?? null,
    createdAt: row.createdAt.toISOString()
  }
}

function toValues(input: ContactRequestInput, quote: Quote, code: string) {
  return {
    code,
    villaId: input.villaId,
    locale: input.locale,
    source: input.source,
    checkIn: input.checkIn,
    checkOut: input.checkOut,
    adults: input.adults,
    children: input.children,
    guestName: input.guestName,
    guestEmail: input.guestEmail,
    guestPhone: input.guestPhone,
    message: input.message,
    quoteReference: `REQ-${code.slice(0, 8).toUpperCase()}`,
    totalIdr: quote.totalIdr,
    isVerified: quote.isVerified,
    expiresAt: new Date(Date.now() + REQUEST_TTL_MS)
  }
}

export async function createContactRequest(input: ContactRequestInput): Promise<BookingRequestSummary> {
  const villa = await findBookingVilla(input.villaId)

  if (!villa || !villa.active) {
    throw new BookingError('Villa not found', 'booking_not_found')
  }

  if (input.adults > villa.maxAdults || input.children > villa.maxChildren) {
    throw new BookingError('Guest count exceeds villa capacity', 'booking_invalid')
  }

  const code = randomUUID()
  const quote = await quoteStay(input)
  const [row] = await db.insert(bookingRequests)
    .values(toValues(input, quote, code))
    .returning()

  if (!row) {
    throw new BookingError('Unable to save request', 'booking_invalid')
  }

  return toSummary(row)
}
