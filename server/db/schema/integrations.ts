import { sql } from 'drizzle-orm'
import {
  bigint,
  boolean,
  check,
  date,
  index,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid
} from 'drizzle-orm/pg-core'
import { bookings } from './bookings'
import { villas } from './villas'

export const paymentProvider = pgEnum('payment_provider', ['xendit'])
export const paymentStatus = pgEnum('payment_status', ['pending', 'paid', 'failed', 'expired', 'refunded'])
export const displayCurrency = pgEnum('display_currency', ['USD', 'EUR', 'AUD'])
export const calendarSourceKind = pgEnum('calendar_source_kind', ['booking_com', 'airbnb', 'google'])

export const payments = pgTable('payments', {
  id: uuid('id').primaryKey().default(sql`pg_catalog.gen_random_uuid()`),
  bookingId: uuid('booking_id').notNull().references(() => bookings.id, { onDelete: 'restrict' }),
  provider: paymentProvider('provider').notNull(),
  providerReference: text('provider_reference').notNull(),
  providerPaymentId: text('provider_payment_id'),
  status: paymentStatus('status').notNull().default('pending'),
  amountIdr: bigint('amount_idr', { mode: 'number' }).notNull(),
  currency: text('currency').notNull().default('IDR'),
  checkoutUrl: text('checkout_url'),
  expiresAt: timestamp('expires_at', { withTimezone: true }),
  paidAt: timestamp('paid_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date())
}, (table) => [
  uniqueIndex('payments_provider_reference_idx').on(table.providerReference),
  index('payments_booking_idx').on(table.bookingId),
  check('payments_amount_chk', sql`amount_idr > 0`),
  check('payments_currency_chk', sql`currency = 'IDR'`)
])

export const paymentEvents = pgTable('payment_events', {
  id: uuid('id').primaryKey().default(sql`pg_catalog.gen_random_uuid()`),
  paymentId: uuid('payment_id').notNull().references(() => payments.id, { onDelete: 'cascade' }),
  providerEventId: text('provider_event_id').notNull(),
  eventType: text('event_type').notNull(),
  status: paymentStatus('status').notNull(),
  payload: jsonb('payload').$type<Record<string, unknown>>().notNull(),
  receivedAt: timestamp('received_at', { withTimezone: true }).notNull().defaultNow()
}, (table) => [
  uniqueIndex('payment_events_provider_event_idx').on(table.providerEventId),
  index('payment_events_payment_idx').on(table.paymentId)
])

export const exchangeRates = pgTable('exchange_rates', {
  currency: displayCurrency('currency').primaryKey(),
  rate: numeric('rate', { precision: 18, scale: 8 }).notNull(),
  fetchedAt: timestamp('fetched_at', { withTimezone: true }).notNull().defaultNow(),
  source: text('source').notNull()
}, () => [
  check('exchange_rates_rate_chk', sql`rate > 0`)
])

export const calendarSources = pgTable('calendar_sources', {
  id: uuid('id').primaryKey().default(sql`pg_catalog.gen_random_uuid()`),
  villaId: uuid('villa_id').notNull().references(() => villas.id, { onDelete: 'cascade' }),
  kind: calendarSourceKind('kind').notNull(),
  name: text('name').notNull(),
  url: text('url').notNull(),
  active: boolean('active').notNull().default(true),
  lastSyncedAt: timestamp('last_synced_at', { withTimezone: true }),
  lastError: text('last_error'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
}, (table) => [
  uniqueIndex('calendar_sources_villa_url_idx').on(table.villaId, table.url),
  index('calendar_sources_villa_idx').on(table.villaId)
])

export const calendarEvents = pgTable('calendar_events', {
  id: uuid('id').primaryKey().default(sql`pg_catalog.gen_random_uuid()`),
  sourceId: uuid('source_id').notNull().references(() => calendarSources.id, { onDelete: 'cascade' }),
  villaId: uuid('villa_id').notNull().references(() => villas.id, { onDelete: 'cascade' }),
  externalId: text('external_id').notNull(),
  startDate: date('start_date').notNull(),
  endDate: date('end_date').notNull(),
  isBlocked: boolean('is_blocked').notNull().default(true),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date())
}, (table) => [
  uniqueIndex('calendar_events_source_external_idx').on(table.sourceId, table.externalId),
  index('calendar_events_villa_dates_idx').on(table.villaId, table.startDate, table.endDate),
  check('calendar_events_dates_chk', sql`end_date >= start_date`)
])
