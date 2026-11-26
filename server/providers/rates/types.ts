import type { DisplayCurrency, ExchangeRate } from '../../../shared/types'

export interface RatesProvider {
  getRates(currencies: readonly DisplayCurrency[]): Promise<ExchangeRate[]>
}
