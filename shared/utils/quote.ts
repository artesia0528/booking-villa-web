import type { PriceLine, Quote } from '../types'
import type { QuotePlaceholderFlags } from '../types/public'
import { eachDate, nightsBetween } from './availability'

export interface MockQuoteRules {
  includedGuests: number
  extraGuestNightlyIdr: number
  weekendUpliftBps: number
  cleaningFeeIdr: number
  serviceFeeBps: number
  taxBps: number
}

export interface MockQuoteInput {
  unit: { id: string; baseNightlyIdr: number; maxGuests: number; minNights: number }
  checkIn: string
  checkOut: string
  adults: number
  children: number
  rules: MockQuoteRules
}

export type MockQuoteResult =
  | { ok: true; quote: Quote; flags: QuotePlaceholderFlags }
  | { ok: false; code: 'invalid_range' | 'min_nights' | 'capacity' }

function bps(amount: number, rateBps: number): number {
  return Math.round((amount * rateBps) / 10_000)
}

export function calculateMockQuote(input: MockQuoteInput): MockQuoteResult {
  const nights = nightsBetween(input.checkIn, input.checkOut)
  if (!nights) return { ok: false, code: 'invalid_range' }
  if (nights < input.unit.minNights) return { ok: false, code: 'min_nights' }
  const guests = input.adults + input.children
  if (input.adults < 1 || guests > input.unit.maxGuests) return { ok: false, code: 'capacity' }

  const nightlyPrices = eachDate(input.checkIn, input.checkOut).map((date) => {
    const weekend = [5, 6].includes(new Date(`${date}T00:00:00Z`).getUTCDay())
    const uplift = weekend ? bps(input.unit.baseNightlyIdr, input.rules.weekendUpliftBps) : 0
    return {
      date,
      baseRateIdr: input.unit.baseNightlyIdr,
      seasonRateIdr: uplift,
      specialRateIdr: null,
      rateIdr: input.unit.baseNightlyIdr + uplift,
      seasonLabelKey: weekend ? 'pricing.weekend' : 'pricing.baseNight',
      specialDay: false,
      weekend
    }
  })

  const accommodationIdr = nightlyPrices.reduce((total, night) => total + night.rateIdr, 0)
  const weekendIdr = nightlyPrices.reduce((total, night) => total + night.seasonRateIdr, 0)
  const extraGuests = Math.max(0, guests - input.rules.includedGuests)
  const extraGuestIdr = extraGuests * input.rules.extraGuestNightlyIdr * nights
  const serviceFeeIdr = bps(accommodationIdr, input.rules.serviceFeeBps)
  const feesIdr = input.rules.cleaningFeeIdr + serviceFeeIdr
  const taxIdr = bps(accommodationIdr + feesIdr, input.rules.taxBps)
  const totalIdr = accommodationIdr + extraGuestIdr + feesIdr + taxIdr

  const lines: PriceLine[] = [
    { labelKey: 'pricing.baseNight', kind: 'base_night', amount: accommodationIdr, isPlaceholder: true },
    ...(weekendIdr ? [{ labelKey: 'pricing.weekend', kind: 'weekend' as const, amount: weekendIdr, isPlaceholder: true }] : []),
    ...(extraGuestIdr ? [{ labelKey: 'pricing.extraGuest', kind: 'extra_guest' as const, amount: extraGuestIdr, isPlaceholder: true }] : []),
    { labelKey: 'pricing.cleaningFee', kind: 'fee', amount: input.rules.cleaningFeeIdr, isPlaceholder: true },
    { labelKey: 'pricing.serviceFee', kind: 'fee', amount: serviceFeeIdr, rateBps: input.rules.serviceFeeBps, isPlaceholder: true },
    { labelKey: 'pricing.tax', kind: 'tax', amount: taxIdr, rateBps: input.rules.taxBps, isPlaceholder: true }
  ]

  return {
    ok: true,
    quote: {
      villaId: input.unit.id,
      checkIn: input.checkIn,
      checkOut: input.checkOut,
      adults: input.adults,
      children: input.children,
      nights,
      currency: 'IDR',
      nightlyPrices,
      lines,
      accommodationIdr,
      feesIdr,
      discountIdr: 0,
      taxIdr,
      totalIdr,
      isVerified: false
    },
    flags: { rates: true, fees: true, taxes: true }
  }
}
