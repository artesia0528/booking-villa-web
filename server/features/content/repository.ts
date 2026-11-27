import { and, asc, eq, inArray } from 'drizzle-orm'
import type { ContentBlockKind, LocaleCode } from '../../../shared/types'
import { db } from '../../db'
import { contentBlocks, contentPages } from '../../db/schema'

export async function findContentPages(slug: string, locale: LocaleCode) {
  return db.select({
    slug: contentPages.slug,
    locale: contentPages.locale,
    title: contentPages.title,
    body: contentPages.body,
    seoTitle: contentPages.seoTitle,
    seoDescription: contentPages.seoDescription,
    ogImageUrl: contentPages.ogImageUrl,
    heroImageUrl: contentPages.heroImageUrl
  }).from(contentPages).where(and(
    eq(contentPages.slug, slug),
    inArray(contentPages.locale, [locale, 'en']),
    eq(contentPages.published, true)
  ))
}

export async function findContentBlocks(slug: string, locale: LocaleCode, kind?: ContentBlockKind) {
  return db.select({
    id: contentBlocks.id,
    pageSlug: contentBlocks.pageSlug,
    locale: contentBlocks.locale,
    kind: contentBlocks.kind,
    key: contentBlocks.key,
    title: contentBlocks.title,
    body: contentBlocks.body,
    meta: contentBlocks.meta,
    sortOrder: contentBlocks.sortOrder
  }).from(contentBlocks).where(and(
    eq(contentBlocks.pageSlug, slug),
    inArray(contentBlocks.locale, [locale, 'en']),
    kind ? eq(contentBlocks.kind, kind) : undefined,
    eq(contentBlocks.published, true)
  )).orderBy(asc(contentBlocks.sortOrder))
}
