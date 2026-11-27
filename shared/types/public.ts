import type { Quote } from './index'

export type AmenityCategory = 'indoor' | 'outdoor' | 'service' | 'access'

export interface Amenity {
  id: string
  labelKey: string
  category: AmenityCategory
  isPlaceholder: boolean
}

export interface Photo {
  id: string
  src: string
  altKey: string
  width: number
  height: number
  category: 'exterior' | 'interior' | 'detail' | 'outdoor' | 'surroundings'
  isHero: boolean
  isPlaceholder: boolean
}

export interface Villa {
  id: string
  slug: string
  nameKey: string
  taglineKey: string
  areaKey: string
  descriptionKey: string
  addressKey: string
  whatsappNumber: string | null
  email: string | null
  instagramUrl: string | null
  mapEmbedUrl: string | null
  amenities: Amenity[]
  photos: Photo[]
  isPlaceholder: boolean
}

export interface UnitSummary {
  id: string
  slug: string
  nameKey: string
  summaryKey: string
  heroPhoto: Photo | null
  maxGuests: number
  bedrooms: number
  bathrooms: number
  baseNightlyIdr: number
  minNights: number
  isPlaceholder: boolean
}

export interface Unit extends UnitSummary {
  villaId: string
  descriptionKey: string
  amenities: Amenity[]
  photos: Photo[]
  checkInTime: string
  checkOutTime: string
  bookingComUrl: string | null
}

export interface Review {
  id: string
  quoteKey: string
  authorKey: string | null
  countryKey: string | null
  sourceKey: string | null
  isPlaceholder: true
}

export interface Faq {
  id: string
  questionKey: string
  answerKey: string
}

export interface AvailabilityRange {
  startDate: string
  endDate: string
  reason: 'booking' | 'owner' | 'maintenance'
}

export interface QuotePlaceholderFlags {
  rates: boolean
  fees: boolean
  taxes: boolean
}

export interface PublicQuote {
  quote: Quote
  flags: QuotePlaceholderFlags
}
