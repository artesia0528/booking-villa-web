import type { AdminBookingListQuery } from '../../../shared/schemas'
import type { AdminBookingDetail, AdminBookingList, AdminBookingSummary } from '#shared/types/admin'
import { findAdminBookingRow, findAdminBookings, type AdminBookingRow } from './admin-repository'
import { findBookingPriceLines, transitionBookingStatus } from './repository'
import { isConflict } from './service'
import { BookingError } from './types'

function iso(value: Date | null) {
  return value ? value.toISOString() : null
}

function toSummary(row: AdminBookingRow): AdminBookingSummary {
  return {
    code: row.code,
    status: row.status,
    source: row.source,
    villaId: row.villaId,
    villaSlug: row.villaSlug,
    villaName: row.villaName,
    checkIn: row.checkIn,
    checkOut: row.checkOut,
    adults: row.adults,
    children: row.children,
    guestName: row.guestName,
    guestEmail: row.guestEmail,
    guestPhone: row.guestPhone,
    totalIdr: row.totalIdr,
    paymentStatus: row.paymentStatus,
    createdAt: row.createdAt.toISOString()
  }
}

function requireRow(row: AdminBookingRow | null) {
  if (!row) throw new BookingError('Booking not found', 'booking_not_found')
  return row
}

async function transition(code: string, to: 'confirmed' | 'cancelled', from: AdminBookingRow['status'][]) {
  try {
    const booking = await transitionBookingStatus(code, to, from)

    if (!booking) {
      throw new BookingError('Invalid booking transition', 'booking_transition_invalid')
    }

    return booking
  } catch (error) {
    if (isConflict(error)) {
      throw new BookingError('Dates are unavailable', 'booking_conflict')
    }

    throw error
  }
}

export async function listAdminBookings(query: AdminBookingListQuery): Promise<AdminBookingList> {
  const { rows, total } = await findAdminBookings(query)
  return { items: rows.map(toSummary), total, limit: query.limit, offset: query.offset }
}

export async function getAdminBooking(code: string): Promise<AdminBookingDetail> {
  const row = requireRow(await findAdminBookingRow(code))
  const lines = await findBookingPriceLines(code)

  return {
    ...toSummary(row),
    notes: row.notes,
    holdExpiresAt: iso(row.holdExpiresAt),
    confirmedAt: iso(row.confirmedAt),
    cancelledAt: iso(row.cancelledAt),
    subtotalIdr: row.subtotalIdr,
    feesIdr: row.feesIdr,
    discountIdr: row.discountIdr,
    taxIdr: row.taxIdr,
    lines
  }
}

export function approveAdminRequest(code: string) {
  return transition(code, 'confirmed', ['pending_request'])
}

export function cancelAdminBooking(code: string) {
  return transition(code, 'cancelled', ['hold', 'pending_request', 'confirmed'])
}
