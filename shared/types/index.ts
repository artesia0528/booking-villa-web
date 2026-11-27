export type LocaleCode = 'en' | 'id'
export type UserRole = 'admin' | 'staff'
export type BookingSource = 'website' | 'whatsapp' | 'booking_com'
export type BookingStatus = 'hold' | 'pending_request' | 'confirmed' | 'cancelled' | 'expired'
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'expired' | 'refunded'
export type CurrencyCode = 'IDR' | 'USD' | 'EUR' | 'AUD'
export type DisplayCurrency = Exclude<CurrencyCode, 'IDR'>
export type SeasonKind = 'dry' | 'rainy' | 'high' | 'peak' | 'special'

export interface VillaImage {
  url: string
  alt: string | null
  caption: string | null
  category: string
  mediaType: 'image' | 'video'
  sortOrder: number
  isHero: boolean
}

export interface VillaSummary {
  id: string
  slug: string
  name: string
  description: string | null
  locale: LocaleCode
  isPlaceholder: boolean
  heroImage: { url: string, alt: string | null, caption: string | null } | null
}

export interface VillaDetail extends VillaSummary {
  images: VillaImage[]
  bookingComUrl: string | null
  whatsappNumber: string | null
  timezone: string
  maxAdults: number
  maxChildren: number
}

export interface AvailabilityBlock {
  checkIn: string
  checkOut: string
  source: 'booking' | 'calendar'
}

export interface AvailabilityResult {
  villaId: string
  checkIn: string
  checkOut: string
  available: boolean
  blocks: AvailabilityBlock[]
}

export type PriceLineKind = 'base_night' | 'season' | 'special_day' | 'weekend' | 'extra_guest' | 'fee' | 'discount' | 'tax'

export interface PriceLine {
  labelKey: string
  kind: PriceLineKind
  amount: number
  rateBps?: number
  isPlaceholder?: boolean
}

export interface NightlyPrice {
  date: string
  baseRateIdr: number
  seasonRateIdr: number
  specialRateIdr: number | null
  rateIdr: number
  seasonLabelKey: string
  specialDay: boolean
  weekend: boolean
}

export interface QuoteInput {
  villaId: string
  checkIn: string
  checkOut: string
  adults: number
  children: number
}

export interface Quote extends QuoteInput {
  nights: number
  currency: 'IDR'
  nightlyPrices: NightlyPrice[]
  lines: PriceLine[]
  accommodationIdr: number
  feesIdr: number
  discountIdr: number
  taxIdr: number
  totalIdr: number
  isVerified: boolean
}

export interface BookingPaymentSummary {
  status: PaymentStatus
  checkoutUrl: string | null
  expiresAt: string | null
}

export interface BookingSummary {
  code: string
  status: BookingStatus
  source: BookingSource
  villaId: string
  villaSlug: string | null
  checkIn: string
  checkOut: string
  adults: number
  children: number
  totalIdr: number
  holdExpiresAt: string | null
  payment: BookingPaymentSummary | null
  quote: Quote
}

export interface PaymentIntent {
  bookingId: string
  reference: string
  amount: number
  currency: 'IDR'
  locale: LocaleCode
  successUrl: string
  failureUrl: string
  expiresAt: string
}

export interface PaymentResult {
  providerReference: string
  providerPaymentId: string | null
  checkoutUrl: string
  status: PaymentStatus
  expiresAt: string | null
}

export interface PaymentCheckout {
  code: string
  providerReference: string
  checkoutUrl: string | null
  status: PaymentStatus
  expiresAt: string | null
}

export interface ExchangeRate {
  currency: DisplayCurrency
  rate: number
  fetchedAt: string
  source: string
}

export * from './content'
export * from './public'
