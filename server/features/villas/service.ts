import type { LocaleCode, VillaDetail, VillaSummary } from '../../../shared/types'
import { findActiveVillas, findImages, findTranslations, findVillaBySlug } from './repository'

type Translation = Awaited<ReturnType<typeof findTranslations>>[number]
type VillaRow = Awaited<ReturnType<typeof findActiveVillas>>[number]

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
  const translations = groupTranslations(await findTranslations(villas.map((villa) => villa.id), locale))

  return villas.map((villa) => ({
    id: villa.id,
    slug: villa.slug,
    isPlaceholder: villa.isPlaceholder,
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

  return {
    id: villa.id,
    slug: villa.slug,
    bookingComUrl: villa.bookingComUrl,
    whatsappNumber: villa.whatsappNumber,
    timezone: villa.timezone,
    maxAdults: villa.maxAdults,
    maxChildren: villa.maxChildren,
    isPlaceholder: villa.isPlaceholder,
    images,
    ...localize(villa, translations, locale)
  }
}
