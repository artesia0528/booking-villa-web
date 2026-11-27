import { execFileSync } from 'node:child_process'
import { and, eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/postgres-js'
import { migrate } from 'drizzle-orm/postgres-js/migrator'
import postgres from 'postgres'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import * as schema from '../../server/db/schema'
import { checkAvailability } from '../../server/features/availability'
import { getContentPage, listContentBlocks } from '../../server/features/content'
import { createContactRequest } from '../../server/features/requests'
import { listGalleryItems } from '../../server/features/villas'

const url = process.env.TEST_DATABASE_URL ?? ''
const describeDb = url ? describe : describe.skip

function connect() {
  const client = postgres(url, { max: 1 })
  return { client, db: drizzle(client, { schema }) }
}

describeDb('content foundation', () => {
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

  it('returns localized pages and blocks with English fallback', async () => {
    const page = await getContentPage('home', 'id')
    expect(page?.title).toBe('Beranda')

    await connection.db.delete(schema.contentBlocks)
      .where(and(
        eq(schema.contentBlocks.key, 'check-in'),
        eq(schema.contentBlocks.locale, 'id')
      ))

    const blocks = await listContentBlocks('faq', 'id', 'faq')
    expect(blocks.map((block) => block.key)).toContain('payment')
    expect(blocks.map((block) => block.locale)).toContain('en')
  })

  it('returns gallery rows by category', async () => {
    const items = await listGalleryItems({ category: 'facilities', locale: 'en' })
    expect(items).toHaveLength(1)
    expect(items[0]).toMatchObject({ category: 'facilities', mediaType: 'image' })
  })

  it('stores contact requests without blocking dates', async () => {
    const dates = { checkIn: '2026-02-10', checkOut: '2026-02-13' }
    const request = await createContactRequest({
      villaId,
      ...dates,
      adults: 2,
      children: 0,
      source: 'website',
      locale: 'en',
      guestName: 'Content Tester',
      guestEmail: 'content@example.com'
    })

    expect(request.status).toBe('pending')
    expect(request.quoteReference).toMatch(/^REQ-/)
    expect(request.totalIdr).toBeGreaterThan(0)

    const [row] = await connection.db.select()
      .from(schema.bookingRequests)
      .where(eq(schema.bookingRequests.code, request.code))
    expect(row?.status).toBe('pending')

    const bookings = await connection.db.select()
      .from(schema.bookings)
      .where(eq(schema.bookings.villaId, villaId))
    expect(bookings).toHaveLength(0)

    expect(await checkAvailability({ villaId, ...dates })).toMatchObject({ available: true })
  })
})
