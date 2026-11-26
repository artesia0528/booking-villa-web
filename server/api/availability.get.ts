import { getQuery } from 'h3'
import { availabilityQuerySchema } from '../../shared/schemas'
import { checkAvailability } from '../features/availability'
import { parseInput } from '../utils/validation'

export default defineEventHandler(async (event) => {
  const query = parseInput(availabilityQuerySchema, getQuery(event))
  return checkAvailability(query)
})
