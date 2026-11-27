import { sql } from 'drizzle-orm'
import {
  boolean,
  check,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  uuid
} from 'drizzle-orm/pg-core'
import { localeCode } from './villas'

export const contentBlockKind = pgEnum('content_block_kind', ['facility', 'faq', 'highlight', 'policy'])

export const contentPages = pgTable('content_pages', {
  slug: text('slug').notNull(),
  locale: localeCode('locale').notNull(),
  title: text('title').notNull(),
  body: text('body').notNull(),
  seoTitle: text('seo_title'),
  seoDescription: text('seo_description'),
  ogImageUrl: text('og_image_url'),
  heroImageUrl: text('hero_image_url'),
  published: boolean('published').notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date())
}, (table) => [
  primaryKey({ columns: [table.slug, table.locale] }),
  index('content_pages_published_idx').on(table.published),
  check('content_pages_slug_chk', sql`slug ~ '^[a-z0-9-]+$'`)
])

export const contentBlocks = pgTable('content_blocks', {
  id: uuid('id').primaryKey().default(sql`pg_catalog.gen_random_uuid()`),
  pageSlug: text('page_slug').notNull(),
  locale: localeCode('locale').notNull(),
  kind: contentBlockKind('kind').notNull(),
  key: text('key').notNull(),
  title: text('title').notNull(),
  body: text('body').notNull(),
  meta: jsonb('meta').$type<Record<string, unknown>>().notNull().default({}),
  sortOrder: integer('sort_order').notNull().default(0),
  published: boolean('published').notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date())
}, (table) => [
  uniqueIndex('content_blocks_page_key_locale_idx').on(table.pageSlug, table.key, table.locale),
  index('content_blocks_page_kind_order_idx').on(table.pageSlug, table.locale, table.kind, table.sortOrder),
  check('content_blocks_key_chk', sql`key ~ '^[a-z0-9-]+$'`),
  check('content_blocks_sort_order_chk', sql`sort_order >= 0`)
])
