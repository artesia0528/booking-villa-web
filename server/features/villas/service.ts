import type { GalleryItem, LocaleCode, VillaDetail, VillaSummary } from '../../../shared/types'
import { findActiveVillas, findGalleryItems, findHeroImages, findImages, findTranslations, findVillaBySlug } from './repository'

type Translation = Awaited<ReturnType<typeof findTranslations>>[number]
type VillaRow = Awaited<ReturnType<typeof findActiveVillas>>[number]
type HeroRow = Awaited<ReturnType<typeof findHeroImages>>[number]
type GalleryRow = Awaited<ReturnType<typeof findGalleryItems>>[number]

function groupBy<T, K>(rows: T[], key: (row: T) => K) {
  const grouped = new Map<K, T[]>()
  for (const row of rows) {
    const current = grouped.get(key(row)) ?? []
    current.push(row)
    grouped.set(key(row), current)
  }
  return grouped
}

function pickTranslation(rows: Translation[], locale: LocaleCode) {
  return rows.find((row) => row.locale === locale)
    ?? rows.find((row) => row.locale === 'en')
    ?? rows[0]
}

function localizeMediaText(value: string | null, locale: LocaleCode) {
  if (!value) {
    return null
  }
  const parts = value.split(' / ')
  return locale === 'id' ? parts[1] ?? parts[0] ?? value : parts[0] ?? value
}

function localizeHero(hero: HeroRow | undefined, locale: LocaleCode) {
  if (!hero) {
    return null
  }
  return {
    url: hero.url,
    alt: localizeMediaText(hero.alt, locale),
    caption: localizeMediaText(hero.caption, locale)
  }
}

function pickHero(rows: HeroRow[]) {
  return rows.find((row) => row.isHero) ?? rows[0]
}

function pickGalleryRow(rows: GalleryRow[], locale: LocaleCode) {
  return rows.find((row) => row.locale === locale)
    ?? rows.find((row) => row.locale === null)
    ?? rows.find((row) => row.locale === 'en')
    ?? rows[0]
}

function localize(villa: VillaRow, translations: Translation[], locale: LocaleCode) {
  const translation = pickTranslation(translations, locale)
  return {
    name: translation?.name ?? villa.name,
    description: translation?.description ?? villa.description,
    locale: translation?.locale ?? locale
  }
}

export async function listVillas(locale: LocaleCode): Promise<VillaSummary[]> {
  const villas = await findActiveVillas()
  const ids = villas.map((villa) => villa.id)
  const translations = groupBy(await findTranslations(ids, locale), (row) => row.villaId)
  const heroes = groupBy(await findHeroImages(ids), (row) => row.villaId)

  return villas.map((villa) => ({
    id: villa.id,
    slug: villa.slug,
    isPlaceholder: villa.isPlaceholder,
    heroImage: localizeHero(pickHero(heroes.get(villa.id) ?? []), locale),
    ...localize(villa, translations.get(villa.id) ?? [], locale)
  }))
}

export async function getVillaBySlug(slug: string, locale: LocaleCode): Promise<VillaDetail | null> {
  const villa = await findVillaBySlug(slug)
  if (!villa) {
    return null
  }

  const translations = await findTranslations([villa.id], locale)
  const images = await findImages(villa.id)
  const hero = pickHero(images.map((image) => ({ villaId: villa.id, ...image })))

  return {
    id: villa.id,
    slug: villa.slug,
    bookingComUrl: villa.bookingComUrl,
    whatsappNumber: villa.whatsappNumber,
    timezone: villa.timezone,
    maxAdults: villa.maxAdults,
    maxChildren: villa.maxChildren,
    isPlaceholder: villa.isPlaceholder,
    heroImage: localizeHero(hero, locale),
    images: images.map((image) => ({
      ...image,
      alt: localizeMediaText(image.alt, locale),
      caption: localizeMediaText(image.caption, locale)
    })),
    ...localize(villa, translations, locale)
  }
}

export async function listGalleryItems(input: {
  villaId?: string
  category?: string
  locale: LocaleCode
}): Promise<GalleryItem[]> {
  const rows = await findGalleryItems(input)
  const villaIds = [...new Set(rows.map((row) => row.villaId))]
  const translations = groupBy(await findTranslations(villaIds, input.locale), (row) => row.villaId)
  const grouped = groupBy(rows, (row) => row.id)

  const items = [...grouped.values()].map((group) => {
    const row = pickGalleryRow(group, input.locale)
    if (!row) {
      return null
    }
    const translated = pickTranslation(translations.get(row.villaId) ?? [], input.locale)
    return {
      id: row.id,
      villaId: row.villaId,
      villaSlug: row.villaSlug,
      villaName: translated?.name ?? row.villaName,
      url: row.url,
      alt: localizeMediaText(row.alt, input.locale),
      caption: localizeMediaText(row.caption, input.locale),
      category: row.category,
      mediaType: row.mediaType,
      sortOrder: row.sortOrder,
      isHero: row.isHero
    }
  })

  return items.filter((item): item is GalleryItem => Boolean(item))
}
