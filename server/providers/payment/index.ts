import { createXenditProvider, type XenditConfig } from './xendit'
import type { PaymentProvider } from './types'

export { PaymentProviderError } from './types'
export type { HandleWebhookInput, PaymentProvider, ProviderWebhookEvent } from './types'

export function getPaymentProvider(): PaymentProvider {
  const config = useRuntimeConfig()
  const xenditConfig: XenditConfig = {
    secretKey: config.xenditSecretKey,
    webhookToken: config.xenditWebhookToken
  }

  return createXenditProvider(xenditConfig)
}
