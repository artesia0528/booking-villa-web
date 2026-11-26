import { execFileSync } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/postgres-js'
import { migrate } from 'drizzle-orm/postgres-js/migrator'
import postgres from 'postgres'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import * as schema from '../../server/db/schema'
import { createBooking } from '../../server/features/bookings'
import { createCheckout, processPaymentEvent, reconcilePayment } from '../../server/features/payments'
import type { PaymentIntent, PaymentResult } from '../../shared/types'
import type { PaymentProvider, ProviderWebhookEvent } from '../../server/providers/payment'

const url = process.env.TEST_DATABASE_URL ?? ''
const describeDb = url ? describe : describe.skip

function connect() {
  const client = postgres(url, { max: 1 })
  return { client, db: drizzle(client, { schema }) }
}

function mockProvider(status: 'paid' | 'expired' | 'failed' = 'paid') {
  const provider: PaymentProvider = {
    createPayment: vi.fn(async (input: PaymentIntent): Promise<PaymentResult> => ({
      providerReference: `ps-${randomUUID().replace(/-/g, '').slice(0, 24)}`,
      providerPaymentId: `py-${randomUUID()}`,
      checkoutUrl: 'https://xen.to/test',
      status: 'pending',
      expiresAt: input.expiresAt
    })),
    handleWebhook: vi.fn(),
    getStatus: vi.fn(async () => status),
    expirePayment: vi.fn()
  }

  return provider
}

function paymentEvent(
  providerReference: string,
  bookingCode: string,
  amountIdr: number,
  status: 'paid' | 'expired' | 'failed'
): ProviderWebhookEvent {
  return {
    providerEventId: `${status}:${providerReference}:${randomUUID()}`,
    providerReference,
    providerPaymentId: `py-${randomUUID()}`,
    eventType: `payment_session.${status}`,
    status,
    reference: `villa-${bookingCode}`,
    amountIdr,
    currency: 'IDR',
    payload: {}
  }
}

describeDb('payment flow', () => {
  let connection: ReturnType<typeof connect>
  let villaId = ''

  beforeAll(async () => {
    connection = connect()
    await connection.client`DROP SCHEMA public CASCADE`
    await connection.client`CREATE SCHEMA public`
    await connection.client`DROP SCHEMA IF EXISTS drizzle CASCADE`
    await migrate(drizzle(connection.client), { migrationsFolder: './drizzle' })
    execFileSync('npm', ['run', 'db:seed'], {
      env: { ...process.env, DATABASE_URL: url },
      stdio: 'pipe'
    })

    const [villa] = await connection.db.select()
      .from(schema.villas)
      .where(eq(schema.villas.slug, 'sample-villa'))
      .limit(1)
    villaId = villa?.id ?? ''
  })

  afterAll(async () => {
    await connection.client.end()
  })

  async function booking(code: string, checkIn: string, checkOut: string) {
    return createBooking({
      villaId,
      source: 'website',
      checkIn,
      checkOut,
      adults: 2,
      children: 0,
      guestName: `Guest ${code}`,
      guestEmail: `${code}@example.com`
    })
  }

  async function bookingStatus(code: string) {
    const [record] = await connection.db.select({ status: schema.bookings.status })
      .from(schema.bookings)
      .where(eq(schema.bookings.code, code))
    return record?.status
  }

  it('stores the amount from the snapshot and reuses a pending checkout', async () => {
    const record = await booking('checkout-once', '2026-10-01', '2026-10-04')
    const provider = mockProvider()
    const first = await createCheckout(record.code, 'en', provider, 'https://example.com')
    const second = await createCheckout(record.code, 'en', provider, 'https://example.com')

    const [payment] = await connection.db.select().from(schema.payments)
      .where(eq(schema.payments.providerReference, first.providerReference))

    expect(payment?.amountIdr).toBe(record.totalIdr)
    expect(second.providerReference).toBe(first.providerReference)
    expect(provider.createPayment).toHaveBeenCalledTimes(1)
  })

  it('confirms once and ignores duplicate or later failure events', async () => {
    const record = await booking('paid-once', '2026-10-05', '2026-10-08')
    const checkout = await createCheckout(record.code, 'en', mockProvider(), 'https://example.com')
    const event = paymentEvent(checkout.providerReference, record.code, record.totalIdr, 'paid')

    expect(await processPaymentEvent(event)).toMatchObject({ handled: true, status: 'paid' })
    expect(await processPaymentEvent(event)).toMatchObject({ handled: false, status: 'paid' })
    expect(await processPaymentEvent(
      paymentEvent(checkout.providerReference, record.code, record.totalIdr, 'expired')
    ))
      .toMatchObject({ status: 'expired' })
    expect(await bookingStatus(record.code)).toBe('confirmed')
  })

  it('rejects an event whose amount does not match the snapshot', async () => {
    const record = await booking('amount-mismatch', '2026-10-09', '2026-10-12')
    const checkout = await createCheckout(record.code, 'en', mockProvider(), 'https://example.com')

    await expect(processPaymentEvent(
      paymentEvent(checkout.providerReference, record.code, record.totalIdr + 1, 'paid')
    )).rejects.toMatchObject({ code: 'payment_provider_error' })
  })

  it('expires the booking when reconciliation finds an expired session', async () => {
    const record = await booking('reconcile-expired', '2026-10-13', '2026-10-16')
    const checkout = await createCheckout(record.code, 'en', mockProvider(), 'https://example.com')

    expect(await reconcilePayment(checkout.providerReference, mockProvider('expired')))
      .toMatchObject({ status: 'expired' })
    expect(await bookingStatus(record.code)).toBe('expired')
  })
})
