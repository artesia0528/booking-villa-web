import { execFileSync } from 'node:child_process'
import { drizzle } from 'drizzle-orm/postgres-js'
import { migrate } from 'drizzle-orm/postgres-js/migrator'
import postgres from 'postgres'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import * as schema from '../../server/db/schema'
import { checkAvailability } from '../../server/features/availability'
import { getVillaBySlug, listVillas } from '../../server/features/villas'

const url = process.env.TEST_DATABASE_URL ?? ''
const describeDb = url ? describe : describe.skip

describeDb('villa and availability services', () => {
  let client: ReturnType<typeof postgres>
  let villaId = ''

  beforeAll(async () => {
    client = postgres(url, { max: 1 })
    await client`DROP SCHEMA public CASCADE`
    await client`CREATE SCHEMA public`
    await client`DROP SCHEMA IF EXISTS drizzle CASCADE`
    await migrate(drizzle(client), { migrationsFolder: './drizzle' })

    execFileSync('npm', ['run', 'db:seed'], {
      env: { ...process.env, DATABASE_URL: url },
      stdio: 'pipe'
    })

    const [villa] = await drizzle(client, { schema }).select().from(schema.villas).limit(1)
    villaId = villa?.id ?? ''
  })

  afterAll(async () => {
    await client.end()
  })

  it('localizes villas and falls back to English', async () => {
    expect((await listVillas('en')).find((villa) => villa.slug === 'sample-villa')?.name).toBe('Sample Villa')
    expect((await listVillas('id')).find((villa) => villa.slug === 'sample-villa')?.name).toBe('Villa Contoh')

    const db = drizzle(client, { schema })
    const [fallback] = await db.insert(schema.villas).values({
      slug: 'fallback-villa',
      name: 'Fallback Villa',
      isPlaceholder: true
    }).returning()

    if (!fallback) {
      throw new Error('Fallback villa missing')
    }

    await db.insert(schema.villaTranslations).values({
      villaId: fallback.id,
      locale: 'en',
      name: 'Fallback Villa'
    })

    expect((await listVillas('id')).find((villa) => villa.slug === 'fallback-villa')?.name).toBe('Fallback Villa')
  })

  it('returns locale-aware hero images for villa cards', async () => {
    const en = (await listVillas('en')).find((villa) => villa.slug === 'sample-villa')
    const id = (await listVillas('id')).find((villa) => villa.slug === 'sample-villa')

    expect(en?.heroImage).toMatchObject({
      url: '/images/placeholder-villa.svg',
      alt: 'Placeholder villa exterior'
    })
    expect(id?.heroImage?.alt).toBe('Placeholder eksterior villa')
  })

  it('returns villa detail with images', async () => {
    const db = drizzle(client, { schema })
    await db.insert(schema.villaImages).values({
      villaId,
      url: '/images/sample.jpg',
      alt: 'Sample',
      isHero: true
    })

    const detail = await getVillaBySlug('sample-villa', 'en')
    expect(detail?.locale).toBe('en')
    expect(detail?.images[0]).toMatchObject({ url: '/images/sample.jpg', isHero: true })
  })

  it('reports booking and calendar blocks with adjacent dates free', async () => {
    const db = drizzle(client, { schema })
    await db.insert(schema.bookings).values({
      code: 'availability-a',
      villaId,
      status: 'confirmed',
      source: 'website',
      checkIn: '2026-10-10',
      checkOut: '2026-10-15',
      adults: 2,
      guestName: 'Guest A',
      guestEmail: 'guest-a@example.com'
    })

    expect(await checkAvailability({ villaId, checkIn: '2026-10-12', checkOut: '2026-10-14' })).toMatchObject({
      available: false,
      blocks: [{ checkIn: '2026-10-10', checkOut: '2026-10-15', source: 'booking' }]
    })
    expect(await checkAvailability({ villaId, checkIn: '2026-10-15', checkOut: '2026-10-18' })).toMatchObject({
      available: true,
      blocks: []
    })

    const [source] = await db.insert(schema.calendarSources).values({
      villaId,
      kind: 'booking_com',
      name: 'External',
      url: 'https://example.com/calendar.ics'
    }).returning()

    if (!source) {
      throw new Error('Calendar source missing')
    }

    await db.insert(schema.calendarEvents).values({
      sourceId: source.id,
      villaId,
      externalId: 'evt-1',
      startDate: '2026-11-01',
      endDate: '2026-11-05'
    })

    expect(await checkAvailability({ villaId, checkIn: '2026-11-03', checkOut: '2026-11-04' })).toMatchObject({
      available: false,
      blocks: [{ checkIn: '2026-11-01', checkOut: '2026-11-05', source: 'calendar' }]
    })
  })
})
