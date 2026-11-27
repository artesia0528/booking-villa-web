import { readBody } from 'h3'
import { contactRequestSchema } from '../../../../shared/schemas'
import { createContactRequest } from '../../../features/requests'
import { throwDomainError } from '../../../utils/domain-errors'
import { parseInput } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const body = parseInput(contactRequestSchema, await readBody(event))

  try {
    return await createContactRequest(body)
  } catch (error) {
    throwDomainError(error)
  }
})
