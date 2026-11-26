import { describe, expect, it } from 'vitest'
import { calculateQuote, QuoteError, type PricingContext } from '../../server/features/pricing'

const VILLA_ID = '11111111-1111-4111-8111-111111111111'
const NIGHTS = { villaId: VILLA_ID, adults: 2, children: 0 }

function context(overrides: Partial<PricingContext> = {}): PricingContext {
  return {
    villaId: VILLA_ID,
    baseNightlyRateIdr: 1_000_000,
    isBaseRateVerified: true,
    settings: {
      includedGuests: 2,
      extraGuestNightlyRateIdr: 100_000,
      weekendUpliftBps: 1000,
      isVerified: true
    },
    seasons: [{
      id: 'season-1',
      kind: 'high',
      startDate: '2026-01-01',
      endDate: '2026-12-31',
      nightlyRateIdr: 1_200_000,
      priority: 0,
      isVerified: true
    }],
    specialDays: [],
    fees: [],
    taxes: [],
    discounts: [],
    ...overrides
  }
}

function lineAmount(quote: ReturnType<typeof calculateQuote>, kind: string) {
  return quote.lines.filter((line) => line.kind === kind).reduce((total, line) => total + line.amount, 0)
}

describe('calculateQuote', () => {
  it('calculates season, weekend, and extra-guest amounts', () => {
    const quote = calculateQuote({ ...NIGHTS, checkIn: '2026-07-01', checkOut: '2026-07-04', adults: 4 }, context())

    expect(quote.nights).toBe(3)
    expect(lineAmount(quote, 'base_night')).toBe(3_000_000)
    expect(lineAmount(quote, 'season')).toBe(600_000)
    expect(lineAmount(quote, 'weekend')).toBe(120_000)
    expect(lineAmount(quote, 'extra_guest')).toBe(600_000)
    expect(quote.totalIdr).toBe(4_320_000)
  })

  it('lets a special day override the season before weekend uplift', () => {
    const ctx = context({
      specialDays: [{
        id: 'special-1',
        date: '2026-07-04',
        nightlyRateIdr: 1_500_000,
        isVerified: true
      }]
    })
    const quote = calculateQuote({ ...NIGHTS, checkIn: '2026-07-03', checkOut: '2026-07-05' }, ctx)

    expect(lineAmount(quote, 'special_day')).toBe(300_000)
    expect(lineAmount(quote, 'weekend')).toBe(270_000)
    expect(quote.totalIdr).toBe(2_970_000)
  })

  it('applies fees, the highest discount, and both tax bases', () => {
    const ctx = context({
      seasons: [{
        id: 'season-1',
        kind: 'high',
        startDate: '2026-01-01',
        endDate: '2026-12-31',
        nightlyRateIdr: 1_000_000,
        priority: 0,
        isVerified: true
      }],
      fees: [
        { nameKey: 'cleaning', amountIdr: 100_000, perNight: false, isVerified: true },
        { nameKey: 'service', amountIdr: 50_000, perNight: true, isVerified: true }
      ],
      discounts: [{ nameKey: 'weekly', minNights: 3, discountBps: 1000, isVerified: true }],
      taxes: [
        { nameKey: 'accommodation_tax', rateBps: 500, appliesTo: 'accommodation', isVerified: true },
        { nameKey: 'service_tax', rateBps: 1000, appliesTo: 'total', isVerified: true }
      ]
    })
    const quote = calculateQuote({ ...NIGHTS, checkIn: '2026-07-06', checkOut: '2026-07-09' }, ctx)

    expect(quote.feesIdr).toBe(250_000)
    expect(quote.discountIdr).toBe(300_000)
    expect(quote.taxIdr).toBe(430_000)
    expect(quote.totalIdr).toBe(3_380_000)
  })

  it('rounds basis-point amounts half-up', () => {
    const ctx = context({
      baseNightlyRateIdr: 5000,
      settings: { includedGuests: 2, extraGuestNightlyRateIdr: 0, weekendUpliftBps: 0, isVerified: true },
      seasons: [{
        id: 'season-1', kind: 'high', startDate: '2026-01-01', endDate: '2026-12-31',
        nightlyRateIdr: 5000, priority: 0, isVerified: true
      }],
      taxes: [{ nameKey: 'rounding_tax', rateBps: 1, appliesTo: 'total', isVerified: true }]
    })
    const quote = calculateQuote({ ...NIGHTS, checkIn: '2026-07-06', checkOut: '2026-07-07' }, ctx)

    expect(quote.taxIdr).toBe(1)
  })

  it('fails when no active rate covers a night', () => {
    const ctx = context({
      seasons: [{
        id: 'season-1', kind: 'high', startDate: '2026-01-01', endDate: '2026-06-30',
        nightlyRateIdr: 1_200_000, priority: 0, isVerified: true
      }]
    })

    expect(() => calculateQuote({ ...NIGHTS, checkIn: '2026-07-01', checkOut: '2026-07-02' }, ctx))
      .toThrow(QuoteError)
  })

  it('marks unverified quotes when an applied rule is unverified', () => {
    const ctx = context({
      specialDays: [{
        id: 'special-1', date: '2026-07-03', nightlyRateIdr: 1_400_000, isVerified: false
      }]
    })
    const quote = calculateQuote({ ...NIGHTS, checkIn: '2026-07-03', checkOut: '2026-07-04' }, ctx)

    expect(quote.isVerified).toBe(false)
  })
})
