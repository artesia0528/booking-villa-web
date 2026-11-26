import type { PaymentIntent, PaymentResult } from '../../../shared/types'
import {
  PaymentProviderError,
  type HandleWebhookInput,
  type PaymentProvider,
  type ProviderWebhookEvent
} from './types'
import {
  getPayment,
  getSession,
  mapPaymentStatus,
  mapSessionStatus,
  request,
  secureEqual,
  type SessionResponse,
  type XenditConfig
} from './xendit-client'
import { xenditSessionSchema, xenditWebhookSchema } from './xendit-schemas'

export type { XenditConfig } from './xendit-client'

type WebhookPayload = ReturnType<typeof xenditWebhookSchema.parse>

async function statusForSession(config: XenditConfig, session: SessionResponse) {
  if (session.status !== 'COMPLETED') return mapSessionStatus(session.status)
  if (!session.payment_id) {
    throw new PaymentProviderError('Completed session has no payment id', 'provider_error')
  }

  return mapPaymentStatus((await getPayment(config, session.payment_id)).status)
}

function matchesSession(session: SessionResponse, expected: WebhookPayload['data']) {
  return session.reference_id === expected.reference_id
    && session.amount === expected.amount
    && session.currency === expected.currency
}

async function reconcileWebhook(
  config: XenditConfig,
  payload: WebhookPayload
): Promise<ProviderWebhookEvent> {
  const session = await getSession(config, payload.data.payment_session_id)

  if (!matchesSession(session, payload.data)) {
    throw new PaymentProviderError('Webhook details do not match the session', 'provider_error')
  }

  return {
    providerEventId: `${payload.event}:${payload.data.payment_session_id}:${payload.data.updated ?? payload.created ?? ''}`,
    providerReference: session.payment_session_id,
    providerPaymentId: session.payment_id ?? null,
    eventType: payload.event,
    status: await statusForSession(config, session),
    reference: session.reference_id,
    amountIdr: session.amount,
    currency: 'IDR',
    payload: payload as unknown as Record<string, unknown>
  }
}

export function createXenditProvider(config: XenditConfig): PaymentProvider {
  return {
    async createPayment(input: PaymentIntent): Promise<PaymentResult> {
      const session = await request(config, '/sessions', xenditSessionSchema, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          reference_id: input.reference,
          session_type: 'PAY',
          mode: 'PAYMENT_LINK',
          amount: input.amount,
          currency: input.currency,
          country: 'ID',
          locale: input.locale,
          capture_method: 'AUTOMATIC',
          description: 'Villa stay booking',
          expires_at: input.expiresAt,
          success_return_url: input.successUrl,
          cancel_return_url: input.failureUrl
        })
      })

      if (!session.payment_link_url) {
        throw new PaymentProviderError('Xendit did not return a checkout URL', 'provider_error')
      }

      return {
        providerReference: session.payment_session_id,
        providerPaymentId: session.payment_id ?? null,
        checkoutUrl: session.payment_link_url,
        status: mapSessionStatus(session.status),
        expiresAt: session.expires_at ?? null
      }
    },

    async handleWebhook(input: HandleWebhookInput) {
      const token = input.headers.get('x-callback-token')

      if (!config.webhookToken || !token || !secureEqual(token, config.webhookToken)) {
        throw new PaymentProviderError('Invalid Xendit callback token', 'invalid_webhook')
      }

      const parsed = xenditWebhookSchema.safeParse(input.payload)

      if (!parsed.success) {
        throw new PaymentProviderError('Invalid Xendit webhook payload', 'invalid_webhook')
      }

      return reconcileWebhook(config, parsed.data)
    },

    async getStatus(reference: string, providerPaymentId?: string | null) {
      const session = await getSession(config, reference)
      const status = await statusForSession(config, session)

      if (providerPaymentId && status === 'paid') {
        return mapPaymentStatus((await getPayment(config, providerPaymentId)).status)
      }

      return status
    },

    async expirePayment(reference: string) {
      await getSession(config, reference)
    }
  }
}
