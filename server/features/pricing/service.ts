import type { Quote, QuoteInput } from '../../../shared/types'
import { calculateQuote } from './calculator'
import { findPricingContext } from './repository'
import { QuoteError } from './types'

const DAY_MS = 86_400_000

export async function quoteStay(input: QuoteInput): Promise<Quote> {
  const nights = (Date.parse(`${input.checkOut}T00:00:00Z`) - Date.parse(`${input.checkIn}T00:00:00Z`)) / DAY_MS

  if (!Number.isInteger(nights) || nights <= 0) {
    throw new QuoteError('Check-out must be after check-in')
  }

  const context = await findPricingContext(input.villaId, input.checkIn, input.checkOut, nights)

  if (!context) {
    throw new QuoteError('Villa is not available for quoting')
  }

  return calculateQuote(input, context)
}
