import { describe, expect, it } from 'vitest'
import { calculateMockQuote, type MockQuoteInput } from '../../shared/utils/quote'

const rules = {
  includedGuests: 2,
  extraGuestNightlyIdr: 250_000,
  weekendUpliftBps: 1_000,
  cleaningFeeIdr: 350_000,
  serviceFeeBps: 500,
  taxBps: 1_100
}

function input(overrides: Partial<MockQuoteInput> = {}): MockQuoteInput {
  return {
    unit: { id: 'unit-1', baseNightlyIdr: 1_000_000, maxGuests: 4, minNights: 3 },
    checkIn: '2026-07-02',
    checkOut: '2026-07-05',
    adults: 4,
    children: 0,
    rules,
    ...overrides
  }
}

describe('calculateMockQuote', () => {
  it('calculates integer totals and flags placeholder lines', () => {
    const result = calculateMockQuote(input())

    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.quote.nights).toBe(3)
    expect(result.quote.accommodationIdr).toBe(3_200_000)
    expect(result.quote.feesIdr).toBe(510_000)
    expect(result.quote.taxIdr).toBe(408_100)
    expect(result.quote.totalIdr).toBe(5_618_100)
    expect(Number.isInteger(result.quote.totalIdr)).toBe(true)
    expect(result.flags).toEqual({ rates: true, fees: true, taxes: true })
    expect(result.quote.lines.every((line) => line.isPlaceholder)).toBe(true)
  })

  it('rejects stays below the minimum nights', () => {
    const result = calculateMockQuote(input({ checkOut: '2026-07-04' }))
    expect(result).toEqual({ ok: false, code: 'min_nights' })
  })

  it('rejects more guests than the unit allows', () => {
    const result = calculateMockQuote(input({ adults: 5 }))
    expect(result).toEqual({ ok: false, code: 'capacity' })
  })
})
