import { sql } from 'drizzle-orm'
import {
  bigint,
  boolean,
  check,
  index,
  integer,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar
} from 'drizzle-orm/pg-core'

export const localeCode = pgEnum('locale_code', ['en', 'id'])
export const mediaType = pgEnum('media_type', ['image', 'video'])

export const villas = pgTable('villas', {
  id: uuid('id').primaryKey().default(sql`pg_catalog.gen_random_uuid()`),
  slug: text('slug').notNull(),
  name: text('name').notNull(),
  description: text('description'),
  bookingComUrl: text('booking_com_url'),
  whatsappNumber: varchar('whatsapp_number', { length: 32 }),
  timezone: text('timezone').notNull().default('Asia/Makassar'),
  maxAdults: integer('max_adults').notNull().default(2),
  maxChildren: integer('max_children').notNull().default(2),
  active: boolean('active').notNull().default(true),
  isPlaceholder: boolean('is_placeholder').notNull().default(false),
  baseNightlyRateIdr: bigint('base_nightly_rate_idr', { mode: 'number' }).notNull().default(2500000),
  isBaseRateVerified: boolean('is_base_rate_verified').notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date())
}, (table) => [
  uniqueIndex('villas_slug_idx').on(table.slug),
  check('villas_capacity_chk', sql`max_adults > 0 AND max_children >= 0`),
  check('villas_base_rate_chk', sql`base_nightly_rate_idr > 0`)
])

export const villaTranslations = pgTable('villa_translations', {
  villaId: uuid('villa_id').notNull().references(() => villas.id, { onDelete: 'cascade' }),
  locale: localeCode('locale').notNull(),
  name: text('name').notNull(),
  description: text('description'),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date())
}, (table) => [
  primaryKey({ columns: [table.villaId, table.locale] })
])

export const villaImages = pgTable('villa_images', {
  id: uuid('id').primaryKey().default(sql`pg_catalog.gen_random_uuid()`),
  villaId: uuid('villa_id').notNull().references(() => villas.id, { onDelete: 'cascade' }),
  url: text('url').notNull(),
  alt: text('alt'),
  caption: text('caption'),
  locale: localeCode('locale'),
  category: text('category').notNull().default('villa'),
  mediaType: mediaType('media_type').notNull().default('image'),
  sortOrder: integer('sort_order').notNull().default(0),
  isHero: boolean('is_hero').notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
}, (table) => [
  index('villa_images_villa_idx').on(table.villaId),
  uniqueIndex('villa_images_villa_url_idx').on(table.villaId, table.url),
  index('villa_images_hero_order_idx').on(table.villaId, table.isHero, table.sortOrder),
  index('villa_images_category_idx').on(table.category),
  uniqueIndex('villa_images_one_hero_idx').on(table.villaId).where(sql`is_hero`),
  check('villa_images_sort_chk', sql`sort_order >= 0`),
  check('villa_images_category_chk', sql`length(category) > 0`)
])
