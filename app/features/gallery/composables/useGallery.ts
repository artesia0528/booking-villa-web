import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import { listUnitPhotos } from '../repository.mock'

export function useGallery(unitId: MaybeRefOrGetter<string>) {
  const key = computed(() => `public-gallery-${toValue(unitId)}`)
  return useAsyncData(key, () => listUnitPhotos(toValue(unitId)), {
    watch: [() => toValue(unitId)],
    default: () => []
  })
}
