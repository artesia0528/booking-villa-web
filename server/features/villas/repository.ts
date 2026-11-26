import { and, asc, eq, inArray } from 'drizzle-orm'
import type { LocaleCode } from '../../../shared/types'
import { db } from '../../db'
import { villaImages, villas, villaTranslations } from '../../db/schema'

export async function findActiveVillas() {
  return db.select({
    id: villas.id,
    slug: villas.slug,
    name: villas.name,
    description: villas.description,
    isPlaceholder: villas.isPlaceholder
  }).from(villas).where(eq(villas.active, true)).orderBy(asc(villas.name))
}

export async function findVillaBySlug(slug: string) {
  const [villa] = await db.select({
    id: villas.id,
    slug: villas.slug,
    name: villas.name,
    description: villas.description,
    bookingComUrl: villas.bookingComUrl,
    whatsappNumber: villas.whatsappNumber,
    timezone: villas.timezone,
    maxAdults: villas.maxAdults,
    maxChildren: villas.maxChildren,
    isPlaceholder: villas.isPlaceholder
  }).from(villas).where(and(eq(villas.slug, slug), eq(villas.active, true))).limit(1)

  return villa ?? null
}

export async function findTranslations(villaIds: string[], locale: LocaleCode) {
  if (villaIds.length === 0) {
    return []
  }

  return db.select().from(villaTranslations).where(and(
    inArray(villaTranslations.villaId, villaIds),
    inArray(villaTranslations.locale, [locale, 'en'])
  ))
}

export async function findImages(villaId: string) {
  return db.select({
    url: villaImages.url,
    alt: villaImages.alt,
    sortOrder: villaImages.sortOrder,
    isHero: villaImages.isHero
  }).from(villaImages).where(eq(villaImages.villaId, villaId)).orderBy(asc(villaImages.sortOrder))
}
