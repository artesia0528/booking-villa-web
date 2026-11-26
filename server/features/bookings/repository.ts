import { and, asc, eq, inArray } from 'drizzle-orm'
import type {
  BookingSource,
  BookingStatus,
  PaymentStatus,
  PriceLine,
  Quote
} from '../../../shared/types'
import { db } from '../../db'
import {
  bookingPriceLines,
  bookingPriceSnapshots,
  bookings,
  payments,
  villas
} from '../../db/schema'

type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0]

export interface CreateBookingData {
  code: string
  villaId: string
  source: BookingSource
  status: 'hold' | 'pending_request'
  checkIn: string
  checkOut: string
  adults: number
  children: number
  guestName: string
  guestEmail: string
  guestPhone?: string
  notes?: string
  holdExpiresAt: Date | null
  quote: Quote
}

export interface BookingRecord {
  id: string
  code: string
  status: BookingStatus
  source: BookingSource
  villaId: string
  villaSlug: string | null
  checkIn: string
  checkOut: string
  adults: number
  children: number
  holdExpiresAt: Date | null
  totalIdr: number
  subtotalIdr: number
  feesIdr: number
  discountIdr: number
  taxIdr: number
  paymentStatus: PaymentStatus | null
  paymentCheckoutUrl: string | null
  paymentExpiresAt: Date | null
}

export async function findBookingVilla(villaId: string) {
  const [villa] = await db.select({
    id: villas.id,
    slug: villas.slug,
    active: villas.active,
    maxAdults: villas.maxAdults,
    maxChildren: villas.maxChildren
  }).from(villas).where(eq(villas.id, villaId)).limit(1)

  return villa ?? null
}

export async function insertBooking(data: CreateBookingData) {
  return db.transaction(async (tx) => {
    const [booking] = await tx.insert(bookings).values({
      code: data.code,
      villaId: data.villaId,
      status: data.status,
      source: data.source,
      checkIn: data.checkIn,
      checkOut: data.checkOut,
      adults: data.adults,
      children: data.children,
      guestName: data.guestName,
      guestEmail: data.guestEmail,
      guestPhone: data.guestPhone,
      notes: data.notes,
      holdExpiresAt: data.holdExpiresAt
    }).returning()

    if (!booking) {
      throw new Error('Booking insert failed')
    }

    await tx.insert(bookingPriceSnapshots).values({
      bookingId: booking.id,
      subtotalIdr: data.quote.accommodationIdr,
      feesIdr: data.quote.feesIdr,
      discountIdr: data.quote.discountIdr,
      taxIdr: data.quote.taxIdr,
      totalIdr: data.quote.totalIdr
    })

    await tx.insert(bookingPriceLines).values(data.quote.lines.map((line, index) => ({
      bookingId: booking.id,
      labelKey: line.labelKey,
      kind: line.kind,
      amountIdr: line.amount,
      sortOrder: index
    })))

    return booking
  })
}

export async function findBookingByCode(code: string): Promise<BookingRecord | null> {
  const [record] = await db.select({
    id: bookings.id,
    code: bookings.code,
    status: bookings.status,
    source: bookings.source,
    villaId: bookings.villaId,
    villaSlug: villas.slug,
    checkIn: bookings.checkIn,
    checkOut: bookings.checkOut,
    adults: bookings.adults,
    children: bookings.children,
    holdExpiresAt: bookings.holdExpiresAt,
    totalIdr: bookingPriceSnapshots.totalIdr,
    subtotalIdr: bookingPriceSnapshots.subtotalIdr,
    feesIdr: bookingPriceSnapshots.feesIdr,
    discountIdr: bookingPriceSnapshots.discountIdr,
    taxIdr: bookingPriceSnapshots.taxIdr,
    paymentStatus: payments.status,
    paymentCheckoutUrl: payments.checkoutUrl,
    paymentExpiresAt: payments.expiresAt
  }).from(bookings)
    .innerJoin(bookingPriceSnapshots, eq(bookingPriceSnapshots.bookingId, bookings.id))
    .innerJoin(villas, eq(villas.id, bookings.villaId))
    .leftJoin(payments, eq(payments.bookingId, bookings.id))
    .where(eq(bookings.code, code))
    .limit(1)

  return record ?? null
}

export async function findBookingPriceLines(code: string): Promise<PriceLine[]> {
  return db.select({
    labelKey: bookingPriceLines.labelKey,
    kind: bookingPriceLines.kind,
    amount: bookingPriceLines.amountIdr
  }).from(bookingPriceLines)
    .innerJoin(bookings, eq(bookings.id, bookingPriceLines.bookingId))
    .where(eq(bookings.code, code))
    .orderBy(asc(bookingPriceLines.sortOrder))
}

export async function transitionBookingStatusWith(
  tx: Transaction,
  code: string,
  to: BookingStatus,
  from: BookingStatus[]
) {
  const [booking] = await tx.update(bookings).set({
    status: to,
    holdExpiresAt: null,
    ...(to === 'confirmed' ? { confirmedAt: new Date() } : {}),
    ...(to === 'cancelled' ? { cancelledAt: new Date() } : {})
  }).where(and(eq(bookings.code, code), inArray(bookings.status, from))).returning()

  return booking ?? null
}

export async function transitionBookingStatus(code: string, to: BookingStatus, from: BookingStatus[]) {
  return db.transaction(tx => transitionBookingStatusWith(tx, code, to, from))
}
