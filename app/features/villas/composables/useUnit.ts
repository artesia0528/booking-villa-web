import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import { getUnit } from '../repository.mock'

export function useUnit(slug: MaybeRefOrGetter<string>) {
  const key = computed(() => `public-unit-${toValue(slug)}`)
  return useAsyncData(key, () => getUnit(toValue(slug)), {
    watch: [() => toValue(slug)],
    default: () => null
  })
}
