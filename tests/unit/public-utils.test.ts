import { describe, expect, it } from 'vitest'
import { checkAvailability, eachDate, isRangeBlocked } from '../../shared/utils/availability'
import { formatCurrencyEstimate, formatDate, formatMoney } from '../../shared/utils/format'
import { parseSearchQuery, serializeSearchQuery } from '../../shared/utils/query'
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../../shared/utils/whatsapp'

describe('availability', () => {
  const blocks = [{ startDate: '2026-12-24', endDate: '2026-12-27', reason: 'booking' as const }]

  it('treats check-out as exclusive', () => {
    expect(isRangeBlocked('2026-12-20', '2026-12-24', blocks)).toBe(false)
    expect(isRangeBlocked('2026-12-27', '2026-12-29', blocks)).toBe(false)
    expect(isRangeBlocked('2026-12-23', '2026-12-25', blocks)).toBe(true)
  })

  it('returns each night and enforces minimum nights', () => {
    expect(eachDate('2026-07-02', '2026-07-05')).toEqual(['2026-07-02', '2026-07-03', '2026-07-04'])
    expect(checkAvailability('2026-07-02', '2026-07-05', 3, [])).toBeNull()
    expect(checkAvailability('2026-07-02', '2026-07-04', 3, [])).toBe('min_nights')
    expect(checkAvailability('2026-12-23', '2026-12-25', 1, blocks)).toBe('blocked')
  })
})

describe('formatters', () => {
  it('formats IDR and static display estimates', () => {
    expect(formatMoney(1_000_000, 'IDR', 'en')).toContain('1,000,000')
    expect(formatCurrencyEstimate(1_000_000, 'USD', 0.000062, 'en')).toContain('62')
    expect(formatDate('2026-07-02', 'en')).toContain('Jul')
  })
})

describe('search query state', () => {
  it('parses valid dates and clamps guest counts', () => {
    const parsed = parseSearchQuery({ checkIn: '2026-07-02', checkOut: '2026-07-05', adults: '99', children: '-2' })
    expect(parsed).toEqual({ checkIn: '2026-07-02', checkOut: '2026-07-05', adults: 20, children: 0 })
  })

  it('drops invalid date ranges and serializes non-defaults only', () => {
    expect(parseSearchQuery({ checkIn: '2026-07-05', checkOut: '2026-07-02', adults: '3' }))
      .toEqual({ checkIn: '2026-07-05', checkOut: undefined, adults: 3, children: 0 })
    expect(serializeSearchQuery({ checkIn: '2026-07-02', checkOut: '2026-07-05', adults: 2, children: 1 }))
      .toEqual({ checkIn: '2026-07-02', checkOut: '2026-07-05', children: '1' })
  })
})

describe('WhatsApp builder', () => {
  it('builds an encoded message and URL', () => {
    const message = buildWhatsAppMessage({ villaName: 'Villa Test', unitName: 'Suite', checkIn: '2026-07-02', checkOut: '2026-07-05', adults: 2, children: 1, locale: 'en' })
    expect(message).toContain('Villa Test')
    expect(buildWhatsAppUrl('+62 812-0000', message)).toBe(`https://wa.me/628120000?text=${encodeURIComponent(message)}`)
    expect(buildWhatsAppUrl('', message)).toBe('')
  })
})
