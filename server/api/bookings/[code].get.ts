import { getRouterParams } from 'h3'
import { bookingLookupSchema } from '../../../shared/schemas'
import { getBooking } from '../../features/bookings'
import { throwDomainError } from '../../utils/domain-errors'
import { parseInput } from '../../utils/validation'

export default defineEventHandler(async (event) => {
  const params = getRouterParams(event)
  const query = parseInput(bookingLookupSchema, { code: String(params.code ?? '') })

  try {
    return await getBooking(query.code)
  } catch (error) {
    throwDomainError(error)
  }
})
