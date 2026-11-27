import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import type { Unit } from '#shared/types'
import { getMockQuote } from '../repository.mock'

export interface QuoteParams {
  unit: MaybeRefOrGetter<Unit | null>
  checkIn: MaybeRefOrGetter<string>
  checkOut: MaybeRefOrGetter<string>
  adults: MaybeRefOrGetter<number>
  children: MaybeRefOrGetter<number>
}

export function useQuote(params: QuoteParams) {
  const key = computed(() => [
    'public-quote',
    toValue(params.unit)?.id ?? 'none',
    toValue(params.checkIn),
    toValue(params.checkOut),
    toValue(params.adults),
    toValue(params.children)
  ].join(':'))

  return useAsyncData(key, async () => {
    const unit = toValue(params.unit)
    if (!unit || !toValue(params.checkIn) || !toValue(params.checkOut)) return null
    return await getMockQuote({
      unit,
      checkIn: toValue(params.checkIn),
      checkOut: toValue(params.checkOut),
      adults: toValue(params.adults),
      children: toValue(params.children)
    })
  }, {
    watch: [
      () => toValue(params.unit)?.id,
      () => toValue(params.checkIn),
      () => toValue(params.checkOut),
      () => toValue(params.adults),
      () => toValue(params.children)
    ],
    default: () => null
  })
}
