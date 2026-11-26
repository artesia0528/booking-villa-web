import { readBody } from 'h3'
import { bookingRequestSchema } from '../../shared/schemas'
import { createBooking } from '../features/bookings'
import { throwDomainError } from '../utils/domain-errors'
import { parseInput } from '../utils/validation'

export default defineEventHandler(async (event) => {
  const body = parseInput(bookingRequestSchema, await readBody(event))

  try {
    return await createBooking(body)
  } catch (error) {
    throwDomainError(error)
  }
})
