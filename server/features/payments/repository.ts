import { and, eq, lte } from 'drizzle-orm'
import type { PaymentStatus } from '../../../shared/types'
import { db } from '../../db'
import { bookingPriceSnapshots, bookings, paymentEvents, payments } from '../../db/schema'
import type { PaymentWebhookEvent } from './types'

export type PaymentTransaction = Parameters<Parameters<typeof db.transaction>[0]>[0]

export interface PaymentRecord {
  id: string
  bookingId: string
  bookingCode: string
  providerReference: string
  providerPaymentId: string | null
  status: PaymentStatus
  amountIdr: number
  checkoutUrl: string | null
  expiresAt: Date | null
}

export interface InsertPaymentData {
  bookingId: string
  providerReference: string
  providerPaymentId: string | null
  amountIdr: number
  checkoutUrl: string
  expiresAt: Date | null
}

const paymentColumns = {
  id: payments.id,
  bookingId: payments.bookingId,
  bookingCode: bookings.code,
  providerReference: payments.providerReference,
  providerPaymentId: payments.providerPaymentId,
  status: payments.status,
  amountIdr: payments.amountIdr,
  checkoutUrl: payments.checkoutUrl,
  expiresAt: payments.expiresAt
}

export async function findBookingForPayment(code: string) {
  const [record] = await db.select({
    id: bookings.id,
    code: bookings.code,
    status: bookings.status,
    villaId: bookings.villaId,
    holdExpiresAt: bookings.holdExpiresAt,
    totalIdr: bookingPriceSnapshots.totalIdr
  }).from(bookings)
    .innerJoin(bookingPriceSnapshots, eq(bookingPriceSnapshots.bookingId, bookings.id))
    .where(eq(bookings.code, code))
    .limit(1)

  return record ?? null
}

export async function findPaymentByBookingId(bookingId: string): Promise<PaymentRecord | null> {
  const [record] = await db.select(paymentColumns).from(payments)
    .innerJoin(bookings, eq(bookings.id, payments.bookingId))
    .where(eq(payments.bookingId, bookingId))
    .limit(1)

  return record ?? null
}

export async function findPaymentByBookingCode(code: string): Promise<PaymentRecord | null> {
  const [record] = await db.select(paymentColumns).from(payments)
    .innerJoin(bookings, eq(bookings.id, payments.bookingId))
    .where(eq(bookings.code, code))
    .limit(1)

  return record ?? null
}

export async function findPaymentByReference(reference: string): Promise<PaymentRecord | null> {
  const [record] = await db.select(paymentColumns).from(payments)
    .innerJoin(bookings, eq(bookings.id, payments.bookingId))
    .where(eq(payments.providerReference, reference))
    .limit(1)

  return record ?? null
}

export async function listDuePayments(limit: number): Promise<PaymentRecord[]> {
  return db.select(paymentColumns).from(payments)
    .innerJoin(bookings, eq(bookings.id, payments.bookingId))
    .where(and(eq(payments.status, 'pending'), lte(payments.expiresAt, new Date())))
    .limit(limit)
}

export async function insertPayment(data: InsertPaymentData) {
  const [record] = await db.insert(payments).values({
    bookingId: data.bookingId,
    provider: 'xendit',
    providerReference: data.providerReference,
    providerPaymentId: data.providerPaymentId,
    amountIdr: data.amountIdr,
    currency: 'IDR',
    checkoutUrl: data.checkoutUrl,
    expiresAt: data.expiresAt,
    status: 'pending'
  }).returning()

  return record ?? null
}

export async function recordPaymentEvent(tx: PaymentTransaction, event: PaymentWebhookEvent) {
  const [record] = await tx.insert(paymentEvents).values({
    paymentId: event.paymentId,
    providerEventId: event.providerEventId,
    eventType: event.eventType,
    status: event.status,
    payload: event.payload
  }).onConflictDoNothing().returning({ id: paymentEvents.id })

  return Boolean(record)
}

export async function updatePaymentStatus(
  tx: PaymentTransaction,
  id: string,
  status: PaymentStatus,
  providerPaymentId?: string | null
) {
  await tx.update(payments).set({
    status,
    providerPaymentId: providerPaymentId ?? undefined,
    paidAt: status === 'paid' ? new Date() : null
  }).where(eq(payments.id, id))
}
