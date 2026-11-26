import { getRouterParams } from 'h3'
import { bookingLookupSchema } from '../../../shared/schemas'
import { getCheckout } from '../../features/payments'
import { throwDomainError } from '../../utils/domain-errors'
import { parseInput } from '../../utils/validation'

export default defineEventHandler(async (event) => {
  const params = getRouterParams(event)
  const query = parseInput(bookingLookupSchema, { code: String(params.code ?? '') })

  try {
    return await getCheckout(query.code)
  } catch (error) {
    throwDomainError(error)
  }
})
