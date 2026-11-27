import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { eq } from 'drizzle-orm'
import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js'
import { createStorageProvider, type StorageProvider } from '../../providers/storage'
import * as schema from '../schema'

type Database = PostgresJsDatabase<typeof schema>
const assetDir = resolve(process.cwd(), 'public/images/villas')

const pages = [
  ['home', 'Home', 'Beranda', 'Placeholder home copy. Replace with verified brand story before launch.', 'Placeholder copy beranda. Ganti dengan cerita brand terverifikasi sebelum peluncuran.'],
  ['villas', 'Villas', 'Villa', 'Placeholder villa collection copy. Replace with verified property details.', 'Placeholder daftar villa. Ganti dengan detail properti terverifikasi.'],
  ['gallery', 'Gallery', 'Galeri', 'Placeholder gallery copy. Replace labels with verified photo captions.', 'Placeholder galeri. Ganti label dengan caption foto terverifikasi.'],
  ['facilities', 'Facilities', 'Fasilitas', 'Placeholder facilities copy. Confirm each facility with the owner.', 'Placeholder fasilitas. Konfirmasi setiap fasilitas dengan pemilik.'],
  ['location', 'Location', 'Lokasi', 'Placeholder location copy. Replace distances with verified travel times.', 'Placeholder lokasi. Ganti jarak dengan waktu tempuh terverifikasi.'],
  ['about', 'About', 'Tentang', 'Placeholder about copy. Replace with the verified owner story.', 'Placeholder tentang. Ganti dengan kisah pemilik terverifikasi.'],
  ['contact', 'Contact', 'Kontak', 'Placeholder contact copy. Replace channels with verified contact details.', 'Placeholder kontak. Ganti kanal dengan detail kontak terverifikasi.'],
  ['faq', 'FAQ', 'Tanya Jawab', 'Placeholder FAQ copy. Replace answers with confirmed policies.', 'Placeholder tanya jawab. Ganti jawaban dengan kebijakan yang dikonfirmasi.'],
  ['terms', 'Terms', 'Syarat', 'Placeholder terms. Have legal terms reviewed before launch.', 'Placeholder syarat. Tinjau syarat legal sebelum peluncuran.'],
  ['privacy', 'Privacy', 'Privasi', 'Placeholder privacy notice. Have legal copy reviewed before launch.', 'Placeholder privasi. Tinjau teks legal sebelum peluncuran.']
] as const

const blocks = [
  ['home', 'hero', 'highlight', 'Beachfront escape', 'Liburan tepi pantai', 'Unverified hero message.', 'Pesan utama belum terverifikasi.'],
  ['facilities', 'pool', 'facility', 'Pool', 'Kolam renang', 'Verify pool details.', 'Verifikasi detail kolam renang.'],
  ['facilities', 'wifi', 'facility', 'Wi-Fi', 'Wi-Fi', 'Verify coverage.', 'Verifikasi jangkauan.'],
  ['facilities', 'kitchen', 'facility', 'Kitchen', 'Dapur', 'Verify kitchen facilities.', 'Verifikasi fasilitas dapur.'],
  ['faq', 'check-in', 'faq', 'Check-in', 'Check-in', 'Verify check-in policy.', 'Verifikasi kebijakan check-in.'],
  ['faq', 'payment', 'faq', 'Payment', 'Pembayaran', 'Verify payment policy.', 'Verifikasi kebijakan pembayaran.'],
  ['faq', 'cancellation', 'faq', 'Cancellation', 'Pembatalan', 'Verify cancellation policy.', 'Verifikasi kebijakan pembatalan.'],
  ['terms', 'booking', 'policy', 'Booking terms', 'Syarat pemesanan', 'Placeholder booking terms.', 'Placeholder syarat pemesanan.'],
  ['privacy', 'data', 'policy', 'Guest data', 'Data tamu', 'Placeholder privacy clause.', 'Placeholder klausul privasi.']
] as const

const media = [
  ['exterior.svg', 'Villa exterior placeholder / Placeholder eksterior vila', 'Placeholder illustration of villa exterior / Ilustrasi placeholder eksterior vila', 'villa', true],
  ['pool.svg', 'Pool placeholder / Placeholder kolam', 'Placeholder illustration of pool and sun deck / Ilustrasi placeholder kolam dan dek matahari', 'facilities', false],
  ['living.svg', 'Living area placeholder / Placeholder ruang keluarga', 'Placeholder illustration of living area / Ilustrasi placeholder ruang keluarga', 'villa', false],
  ['bedroom.svg', 'Bedroom placeholder / Placeholder kamar tidur', 'Placeholder illustration of bedroom / Ilustrasi placeholder kamar tidur', 'villa', false],
  ['breakfast.svg', 'Breakfast placeholder / Placeholder sarapan', 'Placeholder illustration of breakfast / Ilustrasi placeholder sarapan', 'villa', false],
  ['bath.svg', 'Bathroom detail placeholder / Placeholder detail kamar mandi', 'Placeholder illustration of bathroom detail / Ilustrasi placeholder detail kamar mandi', 'facilities', false]
] as const

async function storeAsset(provider: StorageProvider, file: string, key: string, contentType: string) {
  const data = await readFile(resolve(assetDir, file))
  return provider.put({ key, data, contentType })
}

async function seedPages(db: Database, heroImageUrl: string, ogImageUrl: string) {
  await db.insert(schema.contentPages).values(pages.flatMap(([
    slug, enTitle, idTitle, enBody, idBody
  ]) => [
    { slug, locale: 'en' as const, title: enTitle, body: enBody, heroImageUrl, ogImageUrl, published: true },
    { slug, locale: 'id' as const, title: idTitle, body: idBody, heroImageUrl, ogImageUrl, published: true }
  ])).onConflictDoUpdate({
    target: [schema.contentPages.slug, schema.contentPages.locale],
    set: { heroImageUrl, ogImageUrl }
  })
}

async function seedBlocks(db: Database) {
  await db.insert(schema.contentBlocks).values(blocks.flatMap(([
    pageSlug, key, kind, enTitle, idTitle, enBody, idBody
  ], index) => [
    { pageSlug, key, kind, locale: 'en' as const, title: enTitle, body: enBody, sortOrder: index + 1, published: true },
    { pageSlug, key, kind, locale: 'id' as const, title: idTitle, body: idBody, sortOrder: index + 1, published: true }
  ])).onConflictDoNothing()
}

async function seedMedia(db: Database, villaId: string, provider: StorageProvider) {
  for (const [index, [file, alt, caption, category, isHero]] of media.entries()) {
    const stored = await storeAsset(provider, file, `villas/${file}`, 'image/svg+xml')
    await db.insert(schema.villaImages).values({
      villaId,
      url: stored.url,
      alt,
      caption,
      category,
      locale: null,
      mediaType: 'image',
      sortOrder: index + 1,
      isHero
    }).onConflictDoUpdate({
      target: [schema.villaImages.villaId, schema.villaImages.url],
      set: { alt, caption, category, sortOrder: index + 1, isHero }
    })
  }
}

export async function seedMarketing(db: Database, villaId: string, provider = createStorageProvider()) {
  const hero = await storeAsset(provider, 'exterior.svg', 'villas/exterior.svg', 'image/svg+xml')
  const og = await storeAsset(provider, '../og-default.png', 'images/og-default.png', 'image/png')
  await seedPages(db, hero.url, og.url)
  await seedBlocks(db)
  await db.update(schema.villaImages).set({ isHero: false }).where(eq(schema.villaImages.villaId, villaId))
  await seedMedia(db, villaId, provider)
}
