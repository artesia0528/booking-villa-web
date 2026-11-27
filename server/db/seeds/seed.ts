import { and, eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import { createStorageProvider } from '../../providers/storage'
import * as schema from '../schema'
import { seedMarketing } from './marketing'

const connectionString = process.env.DATABASE_URL ?? 'postgres://postgres:postgres@localhost:5432/booking_villa'
const client = postgres(connectionString, { max: 1 })
const db = drizzle(client, { schema })
const storage = createStorageProvider({
  accountId: process.env.NUXT_R2_ACCOUNT_ID ?? '',
  accessKeyId: process.env.NUXT_R2_ACCESS_KEY_ID ?? '',
  secretAccessKey: process.env.NUXT_R2_SECRET_ACCESS_KEY ?? '',
  bucket: process.env.NUXT_R2_BUCKET ?? '',
  publicBaseUrl: process.env.NUXT_R2_PUBLIC_BASE_URL ?? '',
  region: process.env.NUXT_R2_REGION ?? 'auto'
})

const slug = 'sample-villa'

await db.insert(schema.villas).values({
  slug,
  name: 'Sample Villa',
  description: 'Placeholder villa for local development. Replace before launch.',
  maxAdults: 4,
  maxChildren: 2,
  isPlaceholder: true
}).onConflictDoNothing()

const [villa] = await db.select().from(schema.villas).where(eq(schema.villas.slug, slug)).limit(1)

if (!villa) {
  await client.end()
  throw new Error(`Unable to load seed villa: ${slug}`)
}

await seedMarketing(db, villa.id, storage)

await db.insert(schema.villaTranslations).values([
  { villaId: villa.id, locale: 'en', name: 'Sample Villa', description: 'Placeholder villa for local development.' },
  { villaId: villa.id, locale: 'id', name: 'Villa Contoh', description: 'Villa placeholder untuk pengembangan lokal.' }
]).onConflictDoNothing()

await db.insert(schema.pricingSettings).values({
  villaId: villa.id,
  includedGuests: 2,
  extraGuestNightlyRateIdr: 500000,
  weekendUpliftBps: 500,
  isVerified: false,
  sourceNote: 'Placeholder pricing settings; verify with owner.'
}).onConflictDoNothing()

const [season] = await db.select({ id: schema.seasonalRates.id }).from(schema.seasonalRates).where(and(
  eq(schema.seasonalRates.villaId, villa.id),
  eq(schema.seasonalRates.kind, 'high'),
  eq(schema.seasonalRates.startDate, '2026-01-01'),
  eq(schema.seasonalRates.endDate, '2026-12-31')
)).limit(1)

if (!season) {
  await db.insert(schema.seasonalRates).values({
    villaId: villa.id,
    kind: 'high',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    nightlyRateIdr: 2500000,
    isVerified: false,
    sourceNote: 'Placeholder seasonal rate; verify with owner.'
  })
}

await db.insert(schema.taxRules).values({
  villaId: villa.id,
  nameKey: 'placeholder.tax',
  rateBps: 1000,
  appliesTo: 'total',
  isVerified: false,
  sourceNote: 'Placeholder tax rule; verify with accountant or local authority.'
}).onConflictDoNothing()

await client.end()
