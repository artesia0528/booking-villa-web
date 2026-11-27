import { and, eq, lte } from 'drizzle-orm'
import { db } from '../../db'
import { bookings } from '../../db/schema'
import { transitionBookingStatus } from './repository'

export async function expireStaleHolds(limit = 100) {
  const holds = await db.select({ code: bookings.code }).from(bookings)
    .where(and(eq(bookings.status, 'hold'), lte(bookings.holdExpiresAt, new Date())))
    .limit(limit)

  const expired: string[] = []

  for (const hold of holds) {
    const booking = await transitionBookingStatus(hold.code, 'expired', ['hold'])

    if (booking) expired.push(hold.code)
  }

  return expired
}
