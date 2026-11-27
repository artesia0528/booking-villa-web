import type { BookingSource, LocaleCode } from './index'

export type ContentBlockKind = 'facility' | 'faq' | 'highlight' | 'policy'
export type BookingRequestStatus = 'pending' | 'approved' | 'rejected' | 'expired'
export type MediaType = 'image' | 'video'

export interface ContentPage {
  slug: string
  locale: LocaleCode
  title: string
  body: string
  seoTitle: string | null
  seoDescription: string | null
  ogImageUrl: string | null
  heroImageUrl: string | null
}

export interface ContentBlock {
  id: string
  pageSlug: string
  locale: LocaleCode
  kind: ContentBlockKind
  key: string
  title: string
  body: string
  meta: Record<string, unknown>
  sortOrder: number
}

export interface GalleryItem {
  id: string
  villaId: string
  villaSlug: string
  villaName: string
  url: string
  alt: string | null
  caption: string | null
  category: string
  mediaType: MediaType
  sortOrder: number
  isHero: boolean
}

export interface BookingRequestSummary {
  code: string
  villaId: string
  locale: LocaleCode
  source: BookingSource
  status: BookingRequestStatus
  checkIn: string
  checkOut: string
  adults: number
  children: number
  guestName: string
  guestEmail: string
  guestPhone: string | null
  message: string | null
  quoteReference: string
  totalIdr: number
  isVerified: boolean
  expiresAt: string | null
  createdAt: string
}
