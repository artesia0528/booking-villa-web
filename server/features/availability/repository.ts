import { and, asc, eq, gt, inArray, isNull, lt, or } from 'drizzle-orm'
import { INVENTORY_BLOCKING_STATUSES } from '../../../shared/constants'
import { db } from '../../db'
import { bookings, calendarEvents, calendarSources } from '../../db/schema'

export async function findBookingBlocks(villaId: string, from: string, to: string) {
  return db.select({
    checkIn: bookings.checkIn,
    checkOut: bookings.checkOut
  }).from(bookings).where(and(
    eq(bookings.villaId, villaId),
    inArray(bookings.status, [...INVENTORY_BLOCKING_STATUSES]),
    or(isNull(bookings.holdExpiresAt), gt(bookings.holdExpiresAt, new Date())),
    lt(bookings.checkIn, to),
    gt(bookings.checkOut, from)
  )).orderBy(asc(bookings.checkIn))
}

export async function findCalendarBlocks(villaId: string, from: string, to: string) {
  return db.select({
    checkIn: calendarEvents.startDate,
    checkOut: calendarEvents.endDate
  }).from(calendarEvents)
    .innerJoin(calendarSources, eq(calendarEvents.sourceId, calendarSources.id))
    .where(and(
      eq(calendarEvents.villaId, villaId),
      eq(calendarEvents.isBlocked, true),
      eq(calendarSources.active, true),
      lt(calendarEvents.startDate, to),
      gt(calendarEvents.endDate, from)
    ))
    .orderBy(asc(calendarEvents.startDate))
}
