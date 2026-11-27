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
  uniqueIndex,
  uuid
} from 'drizzle-orm/pg-core'
import { bookingSource } from './bookings'
import { localeCode, villas } from './villas'

export const bookingRequestStatus = pgEnum('booking_request_status', ['pending', 'approved', 'rejected', 'expired'])

export const bookingRequests = pgTable('booking_requests', {
  id: uuid('id').primaryKey().default(sql`pg_catalog.gen_random_uuid()`),
  code: uuid('code').notNull(),
  villaId: uuid('villa_id').notNull().references(() => villas.id, { onDelete: 'restrict' }),
  locale: localeCode('locale').notNull(),
  source: bookingSource('source').notNull(),
  checkIn: date('check_in').notNull(),
  checkOut: date('check_out').notNull(),
  adults: integer('adults').notNull(),
  children: integer('children').notNull().default(0),
  guestName: text('guest_name').notNull(),
  guestEmail: text('guest_email').notNull(),
  guestPhone: text('guest_phone'),
  message: text('message'),
  quoteReference: text('quote_reference').notNull(),
  totalIdr: bigint('total_idr', { mode: 'number' }).notNull(),
  isVerified: boolean('is_verified').notNull().default(false),
  status: bookingRequestStatus('status').notNull().default('pending'),
  expiresAt: timestamp('expires_at', { withTimezone: true }),
  resolvedAt: timestamp('resolved_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date())
}, (table) => [
  uniqueIndex('booking_requests_code_idx').on(table.code),
  uniqueIndex('booking_requests_quote_reference_idx').on(table.quoteReference),
  index('booking_requests_status_created_idx').on(table.status, table.createdAt),
  index('booking_requests_villa_idx').on(table.villaId),
  check('booking_requests_dates_chk', sql`check_out > check_in`),
  check('booking_requests_guests_chk', sql`adults > 0 AND children >= 0`),
  check('booking_requests_source_chk', sql`source <> 'booking_com'`),
  check('booking_requests_amount_chk', sql`total_idr >= 0`)
])
