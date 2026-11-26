import { sql } from 'drizzle-orm'
import {
  bigint,
  boolean,
  check,
  date,
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid
} from 'drizzle-orm/pg-core'
import { villas } from './villas'

export const fees = pgTable('fees', {
  id: uuid('id').primaryKey().default(sql`pg_catalog.gen_random_uuid()`),
  villaId: uuid('villa_id').references(() => villas.id, { onDelete: 'cascade' }),
  nameKey: text('name_key').notNull(),
  amountIdr: bigint('amount_idr', { mode: 'number' }).notNull(),
  perNight: boolean('per_night').notNull().default(false),
  active: boolean('active').notNull().default(true),
  isVerified: boolean('is_verified').notNull().default(false),
  sourceNote: text('source_note'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date())
}, (table) => [
  uniqueIndex('fees_villa_name_idx').on(table.villaId, table.nameKey),
  check('fees_amount_chk', sql`amount_idr >= 0`)
])

export const taxRules = pgTable('tax_rules', {
  id: uuid('id').primaryKey().default(sql`pg_catalog.gen_random_uuid()`),
  villaId: uuid('villa_id').references(() => villas.id, { onDelete: 'cascade' }),
  nameKey: text('name_key').notNull(),
  rateBps: integer('rate_bps').notNull(),
  appliesTo: text('applies_to').notNull().default('total'),
  effectiveFrom: date('effective_from'),
  effectiveTo: date('effective_to'),
  active: boolean('active').notNull().default(true),
  isVerified: boolean('is_verified').notNull().default(false),
  sourceNote: text('source_note'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date())
}, (table) => [
  uniqueIndex('tax_rules_villa_name_idx').on(table.villaId, table.nameKey),
  check('tax_rules_rate_chk', sql`rate_bps >= 0`),
  check('tax_rules_applies_chk', sql`applies_to IN ('accommodation', 'total')`),
  check('tax_rules_dates_chk', sql`effective_to IS NULL OR effective_from IS NULL OR effective_to >= effective_from`)
])

export const discounts = pgTable('discounts', {
  id: uuid('id').primaryKey().default(sql`pg_catalog.gen_random_uuid()`),
  villaId: uuid('villa_id').references(() => villas.id, { onDelete: 'cascade' }),
  nameKey: text('name_key').notNull(),
  minNights: integer('min_nights').notNull(),
  discountBps: integer('discount_bps').notNull(),
  effectiveFrom: date('effective_from'),
  effectiveTo: date('effective_to'),
  active: boolean('active').notNull().default(true),
  isVerified: boolean('is_verified').notNull().default(false),
  sourceNote: text('source_note'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date())
}, (table) => [
  uniqueIndex('discounts_villa_name_idx').on(table.villaId, table.nameKey),
  check('discounts_nights_chk', sql`min_nights > 0`),
  check('discounts_rate_chk', sql`discount_bps > 0`),
  check('discounts_dates_chk', sql`effective_to IS NULL OR effective_from IS NULL OR effective_to >= effective_from`)
])
