import { exchangeRateMeta, exchangeRates } from '../../../mocks/currency'
import { simulateLatency } from '../../../mocks/latency'
import type { DisplayCurrency } from '#shared/types'

export interface ExchangeRateSnapshot {
  rates: Record<DisplayCurrency, number>
  fetchedAt: string
  source: string
}

export async function getExchangeRates(): Promise<ExchangeRateSnapshot> {
  await simulateLatency()
  return { rates: exchangeRates, ...exchangeRateMeta }
}
