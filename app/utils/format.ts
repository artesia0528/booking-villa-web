import type { CurrencyCode } from '#shared/types'

export function formatMoney(amount: number, currency: CurrencyCode = 'IDR', locale = 'id-ID') {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0
  }).format(amount)
}
