import { readBody } from 'h3'
import { quoteRequestSchema } from '../../shared/schemas'
import { quoteStay } from '../features/pricing'
import { throwDomainError } from '../utils/domain-errors'
import { parseInput } from '../utils/validation'

export default defineEventHandler(async (event) => {
  const body = parseInput(quoteRequestSchema, await readBody(event))

  try {
    return await quoteStay(body)
  } catch (error) {
    throwDomainError(error)
  }
})
