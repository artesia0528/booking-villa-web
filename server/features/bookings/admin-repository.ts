import { and, count, desc, eq, type SQL } from 'drizzle-orm'
import type { AdminBookingListQuery } from '../../../shared/schemas'
import type { BookingSource, BookingStatus, PaymentStatus } from '../../../shared/types'
import { db } from '../../db'
import { bookingPriceSnapshots, bookings, payments, villas } from '../../db/schema'

const bookingFields = {
  id: bookings.id,
  code: bookings.code,
  status: bookings.status,
  source: bookings.source,
  villaId: bookings.villaId,
  villaSlug: villas.slug,
  villaName: villas.name,
  checkIn: bookings.checkIn,
  checkOut: bookings.checkOut,
  adults: bookings.adults,
  children: bookings.children,
  guestName: bookings.guestName,
  guestEmail: bookings.guestEmail,
  guestPhone: bookings.guestPhone,
  notes: bookings.notes,
  holdExpiresAt: bookings.holdExpiresAt,
  confirmedAt: bookings.confirmedAt,
  cancelledAt: bookings.cancelledAt,
  createdAt: bookings.createdAt,
  subtotalIdr: bookingPriceSnapshots.subtotalIdr,
  feesIdr: bookingPriceSnapshots.feesIdr,
  discountIdr: bookingPriceSnapshots.discountIdr,
  taxIdr: bookingPriceSnapshots.taxIdr,
  totalIdr: bookingPriceSnapshots.totalIdr,
  paymentStatus: payments.status
}

export interface AdminBookingRow {
  id: string
  code: string
  status: BookingStatus
  source: BookingSource
  villaId: string
  villaSlug: string
  villaName: string
  checkIn: string
  checkOut: string
  adults: number
  children: number
  guestName: string
  guestEmail: string
  guestPhone: string | null
  notes: string | null
  holdExpiresAt: Date | null
  confirmedAt: Date | null
  cancelledAt: Date | null
  createdAt: Date
  subtotalIdr: number
  feesIdr: number
  discountIdr: number
  taxIdr: number
  totalIdr: number
  paymentStatus: PaymentStatus | null
}

function adminQuery() {
  return db.select(bookingFields)
    .from(bookings)
    .innerJoin(bookingPriceSnapshots, eq(bookingPriceSnapshots.bookingId, bookings.id))
    .innerJoin(villas, eq(villas.id, bookings.villaId))
    .leftJoin(payments, eq(payments.bookingId, bookings.id))
}

function filters(query: AdminBookingListQuery): SQL[] {
  const clauses: SQL[] = []

  if (query.status) clauses.push(eq(bookings.status, query.status))
  if (query.source) clauses.push(eq(bookings.source, query.source))

  return clauses
}

export async function findAdminBookings(query: AdminBookingListQuery) {
  const clauses = filters(query)
  const where = clauses.length ? and(...clauses) : undefined

  const [rows, totals] = await Promise.all([
    adminQuery()
      .where(where)
      .orderBy(desc(bookings.createdAt))
      .limit(query.limit)
      .offset(query.offset),
    db.select({ value: count() }).from(bookings).where(where)
  ])

  return { rows, total: totals[0]?.value ?? 0 }
}

export async function findAdminBookingRow(code: string): Promise<AdminBookingRow | null> {
  const [row] = await adminQuery().where(eq(bookings.code, code)).limit(1)
  return row ?? null
}
