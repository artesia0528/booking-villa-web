import { listReviews } from '../repository.mock'

export function useReviews() {
  return useAsyncData('public-reviews', listReviews, { default: () => [] })
}
