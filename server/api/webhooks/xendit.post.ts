import { getHeader, readBody } from 'h3'
import { processPaymentEvent } from '../../features/payments'
import { getPaymentProvider } from '../../providers/payment'
import { throwDomainError } from '../../utils/domain-errors'

export default defineEventHandler(async (event) => {
  const headers = new Headers()
  const callbackToken = getHeader(event, 'x-callback-token')

  if (callbackToken) {
    headers.set('x-callback-token', callbackToken)
  }

  try {
    const providerEvent = await getPaymentProvider().handleWebhook({
      headers,
      payload: await readBody(event)
    })

    return { ok: true, ...await processPaymentEvent(providerEvent) }
  } catch (error) {
    throwDomainError(error)
  }
})
