import { computed } from 'vue'
import type { CurrencyCode } from '#shared/types'
import { formatCurrencyEstimate } from '#shared/utils/format'
import { getExchangeRates } from '../repository.mock'

export function useCurrency() {
  const { locale } = useI18n()
  const displayCurrency = useCookie<CurrencyCode>('villa-currency', { default: () => 'IDR' })
  const { data, pending } = useAsyncData('public-exchange-rates', getExchangeRates, { default: () => null })
  const rate = computed(() => {
    if (displayCurrency.value === 'IDR') return 1
    return data.value?.rates[displayCurrency.value] ?? 1
  })

  function estimate(amountIdr: number) {
    const code = displayCurrency.value === 'IDR' ? 'IDR' : displayCurrency.value
    return formatCurrencyEstimate(amountIdr, code, rate.value, locale.value === 'id' ? 'id' : 'en')
  }

  return { displayCurrency, rates: data, pending, rate, estimate }
}
