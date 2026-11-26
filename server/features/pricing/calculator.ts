import type { NightlyPrice, PriceLine, Quote, QuoteInput } from '../../../shared/types'
import { QuoteError, type PricingContext } from './types'

interface CalculatedNight extends NightlyPrice {
  seasonVerified: boolean
  specialVerified: boolean | null
}

function sum(values: number[]) {
  return values.reduce((total, value) => total + value, 0)
}

function bps(amount: number, rateBps: number) {
  if (rateBps < 0 || rateBps > 10000) {
    throw new QuoteError('Rate configuration is invalid')
  }

  return Math.floor((amount * rateBps + 5000) / 10000)
}

function datesBetween(checkIn: string, checkOut: string) {
  const dates: string[] = []
  const cursor = new Date(`${checkIn}T00:00:00Z`)
  const end = new Date(`${checkOut}T00:00:00Z`)

  while (cursor < end) {
    dates.push(cursor.toISOString().slice(0, 10))
    cursor.setUTCDate(cursor.getUTCDate() + 1)
  }

  return dates
}

function pickSeason(context: PricingContext, date: string) {
  return context.seasons
    .filter((season) => season.startDate <= date && date <= season.endDate)
    .sort((a, b) => b.priority - a.priority || b.startDate.localeCompare(a.startDate) || a.id.localeCompare(b.id))[0]
}

function pickSpecial(context: PricingContext, date: string) {
  return context.specialDays
    .filter((special) => special.date === date)
    .sort((a, b) => b.nightlyRateIdr - a.nightlyRateIdr || a.id.localeCompare(b.id))[0]
}

function calculateNights(input: QuoteInput, context: PricingContext) {
  return datesBetween(input.checkIn, input.checkOut).map((date): CalculatedNight => {
    const season = pickSeason(context, date)

    if (!season) {
      throw new QuoteError('No active nightly rate is configured')
    }

    const special = pickSpecial(context, date)
    const preWeekendRate = special?.nightlyRateIdr ?? season.nightlyRateIdr
    const weekend = [5, 6].includes(new Date(`${date}T00:00:00Z`).getUTCDay())
    const rateIdr = weekend ? preWeekendRate + bps(preWeekendRate, context.settings.weekendUpliftBps) : preWeekendRate

    return {
      date,
      baseRateIdr: context.baseNightlyRateIdr,
      seasonRateIdr: season.nightlyRateIdr,
      specialRateIdr: special?.nightlyRateIdr ?? null,
      rateIdr,
      seasonLabelKey: season.kind,
      specialDay: Boolean(special),
      weekend,
      seasonVerified: season.isVerified,
      specialVerified: special?.isVerified ?? null
    }
  })
}

function addLine(lines: PriceLine[], kind: PriceLine['kind'], labelKey: string, amount: number) {
  if (amount !== 0) {
    lines.push({ kind, labelKey, amount })
  }
}

function feeAmount(amountIdr: number, perNight: boolean, nights: number) {
  return perNight ? amountIdr * nights : amountIdr
}

function buildTotals(nights: CalculatedNight[], input: QuoteInput, context: PricingContext) {
  const lines: PriceLine[] = []
  const extraGuests = Math.max(0, input.adults + input.children - context.settings.includedGuests)
  const extraGuestIdr = extraGuests * context.settings.extraGuestNightlyRateIdr * nights.length

  addLine(lines, 'base_night', 'pricing.baseNight', sum(nights.map((night) => night.baseRateIdr)))
  addLine(lines, 'season', 'pricing.season', sum(nights.map((night) => night.seasonRateIdr - night.baseRateIdr)))
  addLine(lines, 'special_day', 'pricing.specialDay', sum(nights.map((night) => (night.specialRateIdr ?? night.seasonRateIdr) - night.seasonRateIdr)))
  addLine(lines, 'weekend', 'pricing.weekend', sum(nights.map((night) => night.rateIdr - (night.specialRateIdr ?? night.seasonRateIdr))))
  addLine(lines, 'extra_guest', 'pricing.extraGuest', extraGuestIdr)

  const feesIdr = sum(context.fees.map((fee) => feeAmount(fee.amountIdr, fee.perNight, nights.length)))
  for (const fee of context.fees) {
    addLine(lines, 'fee', fee.nameKey, feeAmount(fee.amountIdr, fee.perNight, nights.length))
  }

  const accommodationIdr = sum(nights.map((night) => night.rateIdr)) + extraGuestIdr
  const discountBps = Math.max(0, ...context.discounts.map((discount) => discount.discountBps))
  const discountIdr = bps(accommodationIdr, discountBps)
  addLine(lines, 'discount', 'pricing.discount', -discountIdr)

  const afterDiscount = accommodationIdr - discountIdr
  const totalBasis = afterDiscount + feesIdr
  const taxIdr = sum(context.taxes.map((tax) => bps(tax.appliesTo === 'accommodation' ? afterDiscount : totalBasis, tax.rateBps)))
  for (const tax of context.taxes) {
    const basis = tax.appliesTo === 'accommodation' ? afterDiscount : totalBasis
    addLine(lines, 'tax', tax.nameKey, bps(basis, tax.rateBps))
  }

  return { lines, accommodationIdr, feesIdr, discountIdr, taxIdr, totalIdr: totalBasis + taxIdr }
}

function isVerified(context: PricingContext, nights: CalculatedNight[]) {
  return context.isBaseRateVerified
    && context.settings.isVerified
    && nights.every((night) => night.seasonVerified && (night.specialVerified ?? true))
    && context.fees.every((fee) => fee.isVerified)
    && context.taxes.every((tax) => tax.isVerified)
    && context.discounts.every((discount) => discount.isVerified)
}

export function calculateQuote(input: QuoteInput, context: PricingContext): Quote {
  const nights = calculateNights(input, context)
  const totals = buildTotals(nights, input, context)

  return {
    ...input,
    nights: nights.length,
    currency: 'IDR',
    nightlyPrices: nights.map(({ seasonVerified: _seasonVerified, specialVerified: _specialVerified, ...night }) => night),
    ...totals,
    isVerified: isVerified(context, nights)
  }
}
