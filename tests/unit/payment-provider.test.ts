import { afterEach, describe, expect, it, vi } from 'vitest'
import { createXenditProvider } from '../../server/providers/payment/xendit'
import { PaymentProviderError } from '../../server/providers/payment'

const SESSION_ID = 'ps-661f87c614802d6c402cd82d'
const PAYMENT_ID = 'py-cc3938dc-c2a5-43c4-89d7-7570793348c2'
const REFERENCE = `villa-${'1'.repeat(8)}-1111-4111-8111-${'1'.repeat(12)}`

function provider() {
  return createXenditProvider({ secretKey: 'secret', webhookToken: 'callback-token' })
}

function response(body: unknown) {
  return new Response(JSON.stringify(body), { status: 200 })
}

function session(overrides: Record<string, unknown> = {}) {
  return {
    payment_session_id: SESSION_ID,
    reference_id: REFERENCE,
    currency: 'IDR',
    amount: 1_250_000,
    status: 'COMPLETED',
    payment_id: PAYMENT_ID,
    payment_link_url: 'https://xen.to/test',
    ...overrides
  }
}

function webhook(overrides: Record<string, unknown> = {}) {
  return {
    event: 'payment_session.completed',
    created: '2026-12-01T00:00:00Z',
    data: {
      payment_session_id: SESSION_ID,
      reference_id: REFERENCE,
      amount: 1_250_000,
      currency: 'IDR',
      status: 'COMPLETED',
      updated: '2026-12-01T00:01:00Z'
    },
    ...overrides
  }
}

function headers(token = 'callback-token') {
  return new Headers({ 'x-callback-token': token })
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('Xendit provider', () => {
  it('rejects a webhook with the wrong callback token', async () => {
    await expect(provider().handleWebhook({ headers: headers('wrong'), payload: webhook() }))
      .rejects.toMatchObject({ code: 'invalid_webhook' })
  })

  it('maps a reconciled completed session and succeeded payment to paid', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(response(session()))
      .mockResolvedValueOnce(response({
        payment_id: PAYMENT_ID,
        reference_id: REFERENCE,
        currency: 'IDR',
        status: 'SUCCEEDED'
      }))
    vi.stubGlobal('fetch', fetchMock)

    const event = await provider().handleWebhook({ headers: headers(), payload: webhook() })

    expect(event.status).toBe('paid')
    expect(event.providerPaymentId).toBe(PAYMENT_ID)
    expect(event.amountIdr).toBe(1_250_000)
  })

  it('rejects a webhook whose amount does not match the session', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValueOnce(response(session())))

    await expect(provider().handleWebhook({
      headers: headers(),
      payload: webhook({ data: { ...webhook().data, amount: 900_000 } })
    })).rejects.toBeInstanceOf(PaymentProviderError)
  })
})
