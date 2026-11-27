import { getVilla } from '../repository.mock'

export function useVilla() {
  return useAsyncData('public-villa', getVilla, { default: () => null })
}
