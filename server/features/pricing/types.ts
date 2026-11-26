export interface PricingSettingsData {
  includedGuests: number
  extraGuestNightlyRateIdr: number
  weekendUpliftBps: number
  isVerified: boolean
}

export interface SeasonRateData {
  id: string
  kind: string
  startDate: string
  endDate: string
  nightlyRateIdr: number
  priority: number
  isVerified: boolean
}

export interface SpecialDayRateData {
  id: string
  date: string
  nightlyRateIdr: number
  isVerified: boolean
}

export interface FeeData {
  nameKey: string
  amountIdr: number
  perNight: boolean
  isVerified: boolean
}

export interface TaxData {
  nameKey: string
  rateBps: number
  appliesTo: 'accommodation' | 'total'
  isVerified: boolean
}

export interface DiscountData {
  nameKey: string
  minNights: number
  discountBps: number
  isVerified: boolean
}

export interface PricingContext {
  villaId: string
  baseNightlyRateIdr: number
  isBaseRateVerified: boolean
  settings: PricingSettingsData
  seasons: SeasonRateData[]
  specialDays: SpecialDayRateData[]
  fees: FeeData[]
  taxes: TaxData[]
  discounts: DiscountData[]
}

export class QuoteError extends Error {
  constructor(message: string, readonly code: 'quote_unavailable' = 'quote_unavailable') {
    super(message)
  }
}
