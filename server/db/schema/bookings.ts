import { sql } from 'drizzle-orm'
import {
  bigint,
  check,
  date,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid
} from 'drizzle-orm/pg-core'
import { user } from './auth'
import { villas } from './villas'

export const bookingStatus = pgEnum('booking_status', [
  'hold',
  'pending_request',
  'confirmed',
  'cancelled',
  'expired'
])

export const bookingSource = pgEnum('booking_source', ['website', 'whatsapp', 'booking_com'])

export const priceLineKind = pgEnum('price_line_kind', [
  'base_night',
  'season',
  'special_day',
  'weekend',
  'extra_guest',
  'fee',
  'discount',
  'tax'
])

export const bookings = pgTable('bookings', {
  id: uuid('id').primaryKey().default(sql`pg_catalog.gen_random_uuid()`),
  code: text('code').notNull(),
  villaId: uuid('villa_id').notNull().references(() => villas.id, { onDelete: 'restrict' }),
  userId: uuid('user_id').references(() => user.id, { onDelete: 'set null' }),
  status: bookingStatus('status').notNull().default('hold'),
  source: bookingSource('source').notNull(),
  checkIn: date('check_in').notNull(),
  checkOut: date('check_out').notNull(),
  adults: integer('adults').notNull(),
  children: integer('children').notNull().default(0),
  guestName: text('guest_name').notNull(),
  guestEmail: text('guest_email').notNull(),
  guestPhone: text('guest_phone'),
  notes: text('notes'),
  holdExpiresAt: timestamp('hold_expires_at', { withTimezone: true }),
  confirmedAt: timestamp('confirmed_at', { withTimezone: true }),
  cancelledAt: timestamp('cancelled_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date())
}, (table) => [
  uniqueIndex('bookings_code_idx').on(table.code),
  index('bookings_villa_dates_idx').on(table.villaId, table.checkIn, table.checkOut),
  index('bookings_status_hold_idx').on(table.status, table.holdExpiresAt),
  check('bookings_dates_chk', sql`check_out > check_in`),
  check('bookings_guests_chk', sql`adults > 0 AND children >= 0`),
  check('bookings_hold_chk', sql`hold_expires_at IS NULL OR status = 'hold'`)
])

export const bookingPriceSnapshots = pgTable('booking_price_snapshots', {
  id: uuid('id').primaryKey().default(sql`pg_catalog.gen_random_uuid()`),
  bookingId: uuid('booking_id').notNull().references(() => bookings.id, { onDelete: 'cascade' }),
  currency: text('currency').notNull().default('IDR'),
  subtotalIdr: bigint('subtotal_idr', { mode: 'number' }).notNull(),
  feesIdr: bigint('fees_idr', { mode: 'number' }).notNull().default(0),
  discountIdr: bigint('discount_idr', { mode: 'number' }).notNull().default(0),
  taxIdr: bigint('tax_idr', { mode: 'number' }).notNull().default(0),
  totalIdr: bigint('total_idr', { mode: 'number' }).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
}, (table) => [
  uniqueIndex('booking_price_snapshots_booking_idx').on(table.bookingId),
  check('booking_price_snapshots_currency_chk', sql`currency = 'IDR'`),
  check('booking_price_snapshots_amounts_chk', sql`subtotal_idr >= 0 AND fees_idr >= 0 AND discount_idr >= 0 AND tax_idr >= 0 AND total_idr >= 0`)
])

export const bookingPriceLines = pgTable('booking_price_lines', {
  id: uuid('id').primaryKey().default(sql`pg_catalog.gen_random_uuid()`),
  bookingId: uuid('booking_id').notNull().references(() => bookings.id, { onDelete: 'cascade' }),
  labelKey: text('label_key').notNull(),
  kind: priceLineKind('kind').notNull(),
  amountIdr: bigint('amount_idr', { mode: 'number' }).notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
}, (table) => [
  index('booking_price_lines_booking_idx').on(table.bookingId),
  check('booking_price_lines_sort_chk', sql`sort_order >= 0`)
])
