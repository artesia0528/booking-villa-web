import { sql } from 'drizzle-orm'
import {
  bigint,
  boolean,
  check,
  date,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid
} from 'drizzle-orm/pg-core'
import { villas } from './villas'

export const seasonKind = pgEnum('season_kind', ['dry', 'rainy', 'high', 'peak', 'special'])

export const seasonalRates = pgTable('seasonal_rates', {
  id: uuid('id').primaryKey().default(sql`pg_catalog.gen_random_uuid()`),
  villaId: uuid('villa_id').notNull().references(() => villas.id, { onDelete: 'cascade' }),
  kind: seasonKind('kind').notNull(),
  startDate: date('start_date').notNull(),
  endDate: date('end_date').notNull(),
  nightlyRateIdr: bigint('nightly_rate_idr', { mode: 'number' }).notNull(),
  priority: integer('priority').notNull().default(0),
  active: boolean('active').notNull().default(true),
  isVerified: boolean('is_verified').notNull().default(false),
  sourceNote: text('source_note'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date())
}, (table) => [
  index('seasonal_rates_villa_dates_idx').on(table.villaId, table.startDate, table.endDate),
  check('seasonal_rates_date_chk', sql`end_date >= start_date`),
  check('seasonal_rates_amount_chk', sql`nightly_rate_idr > 0`)
])

export const specialDayRates = pgTable('special_day_rates', {
  id: uuid('id').primaryKey().default(sql`pg_catalog.gen_random_uuid()`),
  villaId: uuid('villa_id').notNull().references(() => villas.id, { onDelete: 'cascade' }),
  date: date('date').notNull(),
  nightlyRateIdr: bigint('nightly_rate_idr', { mode: 'number' }).notNull(),
  isVerified: boolean('is_verified').notNull().default(false),
  sourceNote: text('source_note'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
}, (table) => [
  index('special_day_rates_villa_date_idx').on(table.villaId, table.date),
  check('special_day_rates_amount_chk', sql`nightly_rate_idr > 0`)
])

export const pricingSettings = pgTable('pricing_settings', {
  id: uuid('id').primaryKey().default(sql`pg_catalog.gen_random_uuid()`),
  villaId: uuid('villa_id').notNull().references(() => villas.id, { onDelete: 'cascade' }),
  includedGuests: integer('included_guests').notNull().default(2),
  extraGuestNightlyRateIdr: bigint('extra_guest_nightly_rate_idr', { mode: 'number' })
    .notNull()
    .default(0),
  weekendUpliftBps: integer('weekend_uplift_bps').notNull().default(0),
  isVerified: boolean('is_verified').notNull().default(false),
  sourceNote: text('source_note'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date())
}, (table) => [
  index('pricing_settings_villa_idx').on(table.villaId),
  check('pricing_settings_guests_chk', sql`included_guests > 0`),
  check('pricing_settings_rates_chk', sql`extra_guest_nightly_rate_idr >= 0 AND weekend_uplift_bps >= 0`)
])
