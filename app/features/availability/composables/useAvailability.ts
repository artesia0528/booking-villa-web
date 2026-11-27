import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import { getBlockedRanges } from '../repository.mock'

export function useAvailability(unitId: MaybeRefOrGetter<string>) {
  const key = computed(() => `public-availability-${toValue(unitId)}`)
  return useAsyncData(key, () => getBlockedRanges(toValue(unitId)), {
    watch: [() => toValue(unitId)],
    default: () => []
  })
}
