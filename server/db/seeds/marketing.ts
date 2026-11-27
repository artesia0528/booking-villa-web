import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js'
import * as schema from '../schema'

type Database = PostgresJsDatabase<typeof schema>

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

const gallery = [
  ['villa', 'Placeholder villa exterior', 'Placeholder eksterior villa', true],
  ['gallery', 'Placeholder villa interior', 'Placeholder interior villa', false],
  ['gallery', 'Placeholder bedroom', 'Placeholder kamar tidur', false],
  ['facilities', 'Placeholder pool', 'Placeholder kolam renang', false],
  ['location', 'Placeholder beach access', 'Placeholder akses pantai', false]
] as const

export async function seedMarketing(db: Database, villaId: string) {
  await db.insert(schema.contentPages).values(pages.flatMap(([slug, enTitle, idTitle, enBody, idBody]) => [
    { slug, locale: 'en' as const, title: enTitle, body: enBody, published: true },
    { slug, locale: 'id' as const, title: idTitle, body: idBody, published: true }
  ])).onConflictDoNothing()

  await db.insert(schema.contentBlocks).values(blocks.flatMap(([
    pageSlug, key, kind, enTitle, idTitle, enBody, idBody
  ], index) => [
    { pageSlug, key, kind, locale: 'en' as const, title: enTitle, body: enBody, sortOrder: index + 1, published: true },
    { pageSlug, key, kind, locale: 'id' as const, title: idTitle, body: idBody, sortOrder: index + 1, published: true }
  ])).onConflictDoNothing()

  await db.insert(schema.villaImages).values(gallery.map(([category, enAlt, idAlt, isHero], index) => ({
    villaId,
    url: '/images/placeholder-villa.svg',
    alt: `${enAlt} / ${idAlt}`,
    category,
    mediaType: 'image' as const,
    sortOrder: index + 1,
    isHero
  }))).onConflictDoNothing()
}
