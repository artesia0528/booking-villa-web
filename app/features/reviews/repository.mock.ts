import { simulateLatency } from '../../../mocks/latency'
import { reviews } from '../../../mocks/reviews'
import type { Review } from '#shared/types'

export async function listReviews(): Promise<Review[]> {
  await simulateLatency()
  return structuredClone(reviews)
}
