import type { GalleryItem, LocaleCode, VillaDetail, VillaSummary } from '../../../shared/types'
import { findActiveVillas, findGalleryItems, findHeroImages, findImages, findTranslations, findVillaBySlug } from './repository'

type Translation = Awaited<ReturnType<typeof findTranslations>>[number]
type VillaRow = Awaited<ReturnType<typeof findActiveVillas>>[number]
type HeroRow = Awaited<ReturnType<typeof findHeroImages>>[number]

function groupTranslations(rows: Translation[]) {
  const grouped = new Map<string, Translation[]>()

  for (const row of rows) {
    const current = grouped.get(row.villaId) ?? []
    current.push(row)
    grouped.set(row.villaId, current)
  }

  return grouped
}

function pickTranslation(rows: Translation[], locale: LocaleCode) {
  return rows.find((row) => row.locale === locale)
    ?? rows.find((row) => row.locale === 'en')
    ?? rows[0]
}

function localizeAlt(alt: string | null, locale: LocaleCode) {
  if (!alt) {
    return null
  }

  const parts = alt.split(' / ')
  return locale === 'id' ? parts[1] ?? parts[0] ?? alt : parts[0] ?? alt
}

function groupHeroImages(rows: HeroRow[]) {
  const grouped = new Map<string, HeroRow[]>()

  for (const row of rows) {
    const current = grouped.get(row.villaId) ?? []
    current.push(row)
    grouped.set(row.villaId, current)
  }

  return grouped
}

function pickHero(rows: HeroRow[]) {
  return rows.find((row) => row.isHero) ?? rows[0]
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
  const translations = groupTranslations(await findTranslations(ids, locale))
  const heroes = groupHeroImages(await findHeroImages(ids))

  return villas.map((villa) => {
    const hero = pickHero(heroes.get(villa.id) ?? [])
    return {
      id: villa.id,
      slug: villa.slug,
      isPlaceholder: villa.isPlaceholder,
      heroImage: hero ? { url: hero.url, alt: localizeAlt(hero.alt, locale) } : null,
      ...localize(villa, translations.get(villa.id) ?? [], locale)
    }
  })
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
    heroImage: hero ? { url: hero.url, alt: localizeAlt(hero.alt, locale) } : null,
    images: images.map((image) => ({ ...image, alt: localizeAlt(image.alt, locale) })),
    ...localize(villa, translations, locale)
  }
}

export async function listGalleryItems(input: {
  villaId?: string
  category?: string
  locale: LocaleCode
}): Promise<GalleryItem[]> {
  return findGalleryItems(input)
}
