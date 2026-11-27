import type { DisplayCurrency } from '../shared/types'

export const exchangeRates: Record<DisplayCurrency, number> = {
  USD: 0.000062,
  EUR: 0.000057,
  AUD: 0.000095
}

export const exchangeRateMeta = {
  fetchedAt: '2026-01-01',
  source: 'Static mock estimate'
}
