import { execFileSync } from 'node:child_process'
import { eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/postgres-js'
import { migrate } from 'drizzle-orm/postgres-js/migrator'
import postgres from 'postgres'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import * as schema from '../../server/db/schema'

const url = process.env.TEST_DATABASE_URL ?? ''
const describeDb = url ? describe : describe.skip

function connect() {
  const client = postgres(url, { max: 1 })
  return { client, db: drizzle(client, { schema }) }
}

describeDb('database schema', () => {
  let connection: ReturnType<typeof connect>
  let villaId = ''

  beforeAll(async () => {
    connection = connect()
    await connection.client`DROP SCHEMA public CASCADE`
    await connection.client`CREATE SCHEMA public`
    await connection.client`DROP SCHEMA IF EXISTS drizzle CASCADE`
    await migrate(drizzle(connection.client), { migrationsFolder: './drizzle' })

    const env = { ...process.env, DATABASE_URL: url }
    execFileSync('npm', ['run', 'db:seed'], { env, stdio: 'pipe' })
    execFileSync('npm', ['run', 'db:seed'], { env, stdio: 'pipe' })

    const [villa] = await connection.db.select().from(schema.villas).limit(1)
    villaId = villa?.id ?? ''
  })

  afterAll(async () => {
    await connection.client.end()
  })

  function values(code: string, status: 'hold' | 'pending_request' | 'confirmed' | 'cancelled' | 'expired', checkIn: string, checkOut: string) {
    return {
      code,
      villaId,
      status,
      source: 'website' as const,
      checkIn,
      checkOut,
      adults: 2,
      children: 0,
      guestName: `Guest ${code}`,
      guestEmail: `${code.toLowerCase()}@example.com`
    }
  }

  it('seeds once', async () => {
    const rows = await connection.db.select().from(schema.villas).where(eq(schema.villas.slug, 'sample-villa'))
    expect(rows).toHaveLength(1)
  })

  it('allows adjacent confirmed bookings', async () => {
    await expect(connection.db.insert(schema.bookings).values([
      values('adjacent-a', 'confirmed', '2026-07-01', '2026-07-05'),
      values('adjacent-b', 'confirmed', '2026-07-05', '2026-07-08')
    ])).resolves.toBeDefined()
  })

  it('rejects overlapping hold and confirmed bookings', async () => {
    await connection.db.insert(schema.bookings).values(values('block-a', 'confirmed', '2026-08-01', '2026-08-05'))
    await expect(connection.db.insert(schema.bookings).values(
      values('block-b', 'hold', '2026-08-03', '2026-08-06')
    )).rejects.toThrow()

    const blocked = await connection.db.select().from(schema.bookings).where(eq(schema.bookings.code, 'block-b'))
    expect(blocked).toHaveLength(0)
  })

  it('does not let request, cancelled, or expired bookings block dates', async () => {
    await expect(connection.db.insert(schema.bookings).values([
      values('request-a', 'confirmed', '2026-09-01', '2026-09-05'),
      values('request-b', 'pending_request', '2026-09-02', '2026-09-04'),
      values('request-c', 'cancelled', '2026-09-02', '2026-09-04'),
      values('request-d', 'expired', '2026-09-02', '2026-09-04')
    ])).resolves.toBeDefined()
  })
})
