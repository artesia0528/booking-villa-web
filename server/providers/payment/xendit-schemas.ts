import { z } from 'zod'

const idrAmount = z.union([
  z.number().nonnegative(),
  z.string().regex(/^\d+(?:\.\d+)?$/)
]).transform(value => Number(value))

export const xenditSessionSchema = z.object({
  payment_session_id: z.string().length(27),
  reference_id: z.string().min(1).max(64),
  currency: z.literal('IDR'),
  amount: idrAmount,
  status: z.enum(['ACTIVE', 'COMPLETED', 'EXPIRED', 'CANCELED']),
  payment_link_url: z.string().nullable().optional(),
  expires_at: z.string().min(1).nullable().optional(),
  payment_id: z.string().nullable().optional()
})

export const xenditPaymentSchema = z.object({
  payment_id: z.string().min(1),
  reference_id: z.string().min(1).max(64),
  currency: z.literal('IDR'),
  amount: idrAmount.optional(),
  request_amount: idrAmount.optional(),
  status: z.enum(['AUTHORIZED', 'CANCELED', 'SUCCEEDED', 'FAILED', 'EXPIRED', 'PENDING'])
})

export const xenditWebhookSchema = z.object({
  event: z.enum(['payment_session.completed', 'payment_session.expired']),
  created: z.string().min(1).optional(),
  data: z.object({
    payment_session_id: z.string().length(27),
    reference_id: z.string().min(1).max(64),
    amount: idrAmount,
    currency: z.literal('IDR'),
    status: z.enum(['ACTIVE', 'COMPLETED', 'EXPIRED', 'CANCELED']),
    updated: z.string().min(1).optional()
  })
})
