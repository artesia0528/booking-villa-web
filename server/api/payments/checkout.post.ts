import { readBody } from 'h3'
import { paymentCheckoutSchema } from '../../../shared/schemas'
import { createCheckout } from '../../features/payments'
import { throwDomainError } from '../../utils/domain-errors'
import { parseInput } from '../../utils/validation'

export default defineEventHandler(async (event) => {
  const body = parseInput(paymentCheckoutSchema, await readBody(event))

  try {
    return await createCheckout(body.code, body.locale)
  } catch (error) {
    throwDomainError(error)
  }
})
