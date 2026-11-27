import type { ContentBlock, ContentBlockKind, ContentPage, LocaleCode } from '../../../shared/types'
import { findContentBlocks, findContentPages } from './repository'

type PageRow = Awaited<ReturnType<typeof findContentPages>>[number]
type BlockRow = Awaited<ReturnType<typeof findContentBlocks>>[number]

function pickLocale<T extends { locale: LocaleCode }>(rows: T[], locale: LocaleCode) {
  return rows.find((row) => row.locale === locale)
    ?? rows.find((row) => row.locale === 'en')
    ?? rows[0]
}

function groupBlocks(rows: BlockRow[]) {
  const grouped = new Map<string, BlockRow[]>()

  for (const row of rows) {
    const current = grouped.get(row.key) ?? []
    current.push(row)
    grouped.set(row.key, current)
  }

  return grouped
}

function toPage(row: PageRow): ContentPage {
  return {
    slug: row.slug,
    locale: row.locale,
    title: row.title,
    body: row.body,
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
    ogImageUrl: row.ogImageUrl,
    heroImageUrl: row.heroImageUrl
  }
}

function toBlock(row: BlockRow): ContentBlock {
  return {
    id: row.id,
    pageSlug: row.pageSlug,
    locale: row.locale,
    kind: row.kind,
    key: row.key,
    title: row.title,
    body: row.body,
    meta: row.meta,
    sortOrder: row.sortOrder
  }
}

export async function getContentPage(slug: string, locale: LocaleCode): Promise<ContentPage | null> {
  const row = pickLocale(await findContentPages(slug, locale), locale)
  return row ? toPage(row) : null
}

export async function listContentBlocks(
  slug: string,
  locale: LocaleCode,
  kind?: ContentBlockKind
): Promise<ContentBlock[]> {
  const grouped = groupBlocks(await findContentBlocks(slug, locale, kind))
  return [...grouped.values()]
    .map((rows) => pickLocale(rows, locale))
    .filter((row): row is BlockRow => Boolean(row))
    .map(toBlock)
}
