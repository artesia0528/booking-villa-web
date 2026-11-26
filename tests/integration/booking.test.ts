import { execFileSync } from 'node:child_process'
import { eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/postgres-js'
import { migrate } from 'drizzle-orm/postgres-js/migrator'
import postgres from 'postgres'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import * as schema from '../../server/db/schema'
import { checkAvailability } from '../../server/features/availability'
import { createBooking, getBooking, transitionBooking } from '../../server/features/bookings'

const url = process.env.TEST_DATABASE_URL ?? ''
const describeDb = url ? describe : describe.skip

function connect() {
  const client = postgres(url, { max: 1 })
  return { client, db: drizzle(client, { schema }) }
}

describeDb('booking service', () => {
  let connection: ReturnType<typeof connect>
  let villaId = ''

  beforeAll(async () => {
    connection = connect()
    await connection.client`DROP SCHEMA public CASCADE`
    await connection.client`CREATE SCHEMA public`
    await connection.client`DROP SCHEMA IF EXISTS drizzle CASCADE`
    await migrate(drizzle(connection.client), { migrationsFolder: './drizzle' })

    execFileSync('npm', ['run', 'db:seed'], {
      env: { ...process.env, DATABASE_URL: url },
      stdio: 'pipe'
    })

    const [villa] = await connection.db.select().from(schema.villas).limit(1)
    villaId = villa?.id ?? ''
  })

  afterAll(async () => {
    await connection.client.end()
  })

  function input(code: string, source: 'website' | 'whatsapp', checkIn: string, checkOut: string) {
    return {
      villaId,
      source,
      checkIn,
      checkOut,
      adults: 2,
      children: 0,
      guestName: `Guest ${code}`,
      guestEmail: `${code}@example.com`
    }
  }

  it('creates a hold with an immutable snapshot and blocks dates', async () => {
    const booking = await createBooking(input('hold-a', 'website', '2026-12-01', '2026-12-04'))

    expect(booking.status).toBe('hold')
    expect(await checkAvailability({ villaId, checkIn: '2026-12-02', checkOut: '2026-12-03' }))
      .toMatchObject({ available: false })

    const [snapshot] = await connection.db.select({ totalIdr: schema.bookingPriceSnapshots.totalIdr })
      .from(schema.bookingPriceSnapshots)
      .innerJoin(schema.bookings, eq(schema.bookings.id, schema.bookingPriceSnapshots.bookingId))
      .where(eq(schema.bookings.code, booking.code))

    expect(snapshot?.totalIdr).toBe(booking.quote.totalIdr)

    const lines = await connection.db.select().from(schema.bookingPriceLines)
      .innerJoin(schema.bookings, eq(schema.bookings.id, schema.bookingPriceLines.bookingId))
      .where(eq(schema.bookings.code, booking.code))

    expect(lines.length).toBeGreaterThan(0)
  })

  it('rejects an overlapping hold', async () => {
    await createBooking(input('overlap-a', 'website', '2026-01-01', '2026-01-05'))

    await expect(createBooking(input('overlap-b', 'website', '2026-01-03', '2026-01-06')))
      .rejects.toMatchObject({ code: 'booking_conflict' })
  })

  it('allows an adjacent confirmed booking', async () => {
    const first = await createBooking(input('adjacent-a', 'website', '2026-02-01', '2026-02-04'))
    await transitionBooking(first.code, 'confirmed')
    const second = await createBooking(input('adjacent-b', 'website', '2026-02-04', '2026-02-07'))

    expect(second.status).toBe('hold')
  })

  it('releases availability when a hold expires', async () => {
    const booking = await createBooking(input('expired-a', 'website', '2026-03-01', '2026-03-04'))
    await connection.db.update(schema.bookings)
      .set({ holdExpiresAt: new Date(Date.now() - 1000) })
      .where(eq(schema.bookings.code, booking.code))

    expect(await checkAvailability({ villaId, checkIn: '2026-03-02', checkOut: '2026-03-03' }))
      .toMatchObject({ available: true })
  })

  it('enforces request transitions without exposing guest email', async () => {
    const request = await createBooking(input('request-a', 'whatsapp', '2026-04-01', '2026-04-04'))

    expect(request.status).toBe('pending_request')
    await expect(transitionBooking(request.code, 'expired')).rejects.toMatchObject({ code: 'booking_transition_invalid' })

    const confirmed = await transitionBooking(request.code, 'confirmed')
    expect(confirmed.status).toBe('confirmed')
    await expect(transitionBooking(request.code, 'confirmed')).rejects.toMatchObject({ code: 'booking_transition_invalid' })

    const record = await getBooking(request.code)
    expect(record).not.toHaveProperty('guestEmail')
    expect(record.totalIdr).toBe(request.quote.totalIdr)
  })
})
