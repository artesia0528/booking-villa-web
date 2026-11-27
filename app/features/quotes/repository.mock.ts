import { simulateLatency } from '../../../mocks/latency'
import { mockQuoteRules } from '../../../mocks/pricing'
import { calculateMockQuote, type MockQuoteInput, type MockQuoteResult } from '#shared/utils/quote'

export type QuoteRequest = Omit<MockQuoteInput, 'rules'>

export async function getMockQuote(input: QuoteRequest): Promise<MockQuoteResult> {
  await simulateLatency()
  return calculateMockQuote({ ...input, rules: mockQuoteRules })
}
