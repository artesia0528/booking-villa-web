import { faqs } from '../../../mocks/faqs'
import { simulateLatency } from '../../../mocks/latency'
import type { Faq } from '#shared/types'

export async function listFaqs(): Promise<Faq[]> {
  await simulateLatency()
  return structuredClone(faqs)
}
