import { execFileSync } from 'node:child_process'
import { eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/postgres-js'
import { migrate } from 'drizzle-orm/postgres-js/migrator'
import postgres from 'postgres'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { withAdvisoryLock } from '../../server/db'
import * as schema from '../../server/db/schema'
import { checkAvailability } from '../../server/features/availability'
import { createBooking, expireStaleHolds } from '../../server/features/bookings'
import { cleanupRateLimits, consumeRateLimit } from '../../server/features/ops'

const url = process.env.TEST_DATABASE_URL ?? ''
const describeDb = url ? describe : describe.skip

function connect() {
  const client = postgres(url, { max: 1 })
  return { client, db: drizzle(client, { schema }) }
}

describeDb('ops hardening', () => {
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

  async function booking(name: string, checkIn: string, checkOut: string) {
    return createBooking({
      villaId,
      source: 'website',
      checkIn,
      checkOut,
      adults: 2,
      children: 0,
      guestName: name,
      guestEmail: `${name}@example.com`
    })
  }

  it('expires stale holds so the exclusion constraint stops blocking dates', async () => {
    const stale = await booking('stale-hold', '2026-11-01', '2026-11-04')

    await connection.db.update(schema.bookings)
      .set({ holdExpiresAt: new Date(Date.now() - 60_000) })
      .where(eq(schema.bookings.code, stale.code))

    expect(await checkAvailability({ villaId, checkIn: '2026-11-01', checkOut: '2026-11-04' }))
      .toMatchObject({ available: true })

    expect(await expireStaleHolds()).toEqual([stale.code])
    expect(await expireStaleHolds()).toEqual([])

    const [record] = await connection.db.select({ status: schema.bookings.status })
      .from(schema.bookings)
      .where(eq(schema.bookings.code, stale.code))
    expect(record?.status).toBe('expired')

    const fresh = await booking('after-sweep', '2026-11-01', '2026-11-04')
    expect(fresh.status).toBe('hold')
  })

  it('serializes advisory lock callers', async () => {
    const order: string[] = []
    let release = () => {}
    const gate = new Promise<void>((resolve) => { release = resolve })

    const first = withAdvisoryLock(9911, async () => {
      order.push('first-start')
      await gate
      order.push('first-end')
      return 1
    })
    const second = withAdvisoryLock(9911, async () => {
      order.push('second-start')
      return 2
    })

    release()
    expect(await Promise.all([first, second])).toEqual([1, 2])
    expect(order).toEqual(['first-start', 'first-end', 'second-start'])
  })

  it('rate limits a key and resets the window', async () => {
    const key = 'rate-limit-test'
    await connection.db.delete(schema.rateLimitCounters)
      .where(eq(schema.rateLimitCounters.key, key))

    expect(await consumeRateLimit(key, 2, 60_000)).toBe(true)
    expect(await consumeRateLimit(key, 2, 60_000)).toBe(true)
    expect(await consumeRateLimit(key, 2, 60_000)).toBe(false)

    await connection.db.update(schema.rateLimitCounters)
      .set({ windowStart: Date.now() - 61_000 })
      .where(eq(schema.rateLimitCounters.key, key))

    expect(await consumeRateLimit(key, 2, 60_000)).toBe(true)

    await connection.db.update(schema.rateLimitCounters)
      .set({ updatedAt: new Date(Date.now() - 86_400_000 - 1) })
      .where(eq(schema.rateLimitCounters.key, key))

    expect(await cleanupRateLimits()).toBeGreaterThan(0)
  })
})
