import { execFileSync } from 'node:child_process'
import { eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/postgres-js'
import { migrate } from 'drizzle-orm/postgres-js/migrator'
import postgres from 'postgres'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import type { AdminBookingSummary } from '../../shared/types/admin'
import * as schema from '../../server/db/schema'
import { checkAvailability } from '../../server/features/availability'
import {
  approveAdminRequest,
  cancelAdminBooking,
  createBooking,
  getAdminBooking,
  getBooking,
  listAdminBookings,
  transitionBooking
} from '../../server/features/bookings'

const url = process.env.TEST_DATABASE_URL ?? ''
const describeDb = url ? describe : describe.skip

function connect() {
  const client = postgres(url, { max: 1 })
  return { client, db: drizzle(client, { schema }) }
}

describeDb('admin booking service', () => {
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

    const [villa] = await connection.db.select({ id: schema.villas.id })
      .from(schema.villas)
      .where(eq(schema.villas.slug, 'sample-villa'))
      .limit(1)

    villaId = villa?.id ?? ''
  })

  afterAll(async () => {
    await connection.client.end()
  })

  function input(name: string, source: 'website' | 'whatsapp', checkIn: string, checkOut: string) {
    return {
      villaId,
      source,
      checkIn,
      checkOut,
      adults: 2,
      children: 0,
      guestName: `Guest ${name}`,
      guestEmail: `${name}@example.com`,
      guestPhone: '+6281234567890',
      notes: `Admin note for ${name}`
    }
  }

  it('includes guest PII in admin detail without exposing it publicly', async () => {
    const booking = await createBooking(input('admin-detail', 'whatsapp', '2026-05-01', '2026-05-04'))
    const detail = await getAdminBooking(booking.code)

    expect(detail).toMatchObject({
      code: booking.code,
      guestName: 'Guest admin-detail',
      guestEmail: 'admin-detail@example.com',
      guestPhone: '+6281234567890',
      notes: 'Admin note for admin-detail'
    })
    expect(detail.lines.length).toBeGreaterThan(0)
    expect(await getBooking(booking.code)).not.toHaveProperty('guestEmail')
  })

  it('filters the admin booking list', async () => {
    const booking = await createBooking(input('admin-list', 'whatsapp', '2026-05-10', '2026-05-13'))
    const result = await listAdminBookings({
      status: 'pending_request',
      source: 'whatsapp',
      limit: 20,
      offset: 0
    })

    expect(result.items.map((item: AdminBookingSummary) => item.code)).toContain(booking.code)
    expect(result.items.every((item: AdminBookingSummary) => item.status === 'pending_request' && item.source === 'whatsapp')).toBe(true)
  })

  it('approves a request once', async () => {
    const booking = await createBooking(input('admin-approve', 'whatsapp', '2026-06-01', '2026-06-04'))

    expect((await approveAdminRequest(booking.code)).status).toBe('confirmed')
    await expect(approveAdminRequest(booking.code)).rejects.toMatchObject({ code: 'booking_transition_invalid' })
  })

  it('rejects approval when dates now conflict', async () => {
    const request = await createBooking(input('admin-conflict', 'whatsapp', '2026-07-01', '2026-07-04'))
    const blocking = await createBooking(input('admin-block', 'website', '2026-07-02', '2026-07-05'))
    await transitionBooking(blocking.code, 'confirmed')

    await expect(approveAdminRequest(request.code)).rejects.toMatchObject({ code: 'booking_conflict' })
  })

  it('releases availability when an admin cancels', async () => {
    const booking = await createBooking(input('admin-cancel', 'website', '2026-08-01', '2026-08-04'))
    await transitionBooking(booking.code, 'confirmed')

    expect(await checkAvailability({ villaId, checkIn: '2026-08-02', checkOut: '2026-08-03' }))
      .toMatchObject({ available: false })

    expect((await cancelAdminBooking(booking.code)).status).toBe('cancelled')
    expect(await checkAvailability({ villaId, checkIn: '2026-08-02', checkOut: '2026-08-03' }))
      .toMatchObject({ available: true })
  })
})
