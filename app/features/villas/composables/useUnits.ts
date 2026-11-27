import { listUnits } from '../repository.mock'

export function useUnits() {
  return useAsyncData('public-units', listUnits, { default: () => [] })
}
