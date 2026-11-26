import { z } from 'zod'

const dateString = z.string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Expected YYYY-MM-DD')
  .refine((value) => {
    const date = new Date(`${value}T00:00:00Z`)
    return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value
  }, 'Expected a valid calendar date')

const rangeFields = {
  checkIn: dateString,
  checkOut: dateString
}

const rangeRefine = {
  message: 'Check-out must be after check-in',
  path: ['checkOut']
}

export const localeSchema = z.enum(['en', 'id'])
export const userRoleSchema = z.enum(['admin', 'staff'])
export const bookingSourceSchema = z.enum(['website', 'whatsapp', 'booking_com'])
export const bookingStatusSchema = z.enum(['hold', 'pending_request', 'confirmed', 'cancelled', 'expired'])
export const paymentStatusSchema = z.enum(['pending', 'paid', 'failed', 'expired', 'refunded'])
export const currencySchema = z.enum(['IDR', 'USD', 'EUR', 'AUD'])

export const loginSchema = z.object({
  email: z.string().email().max(254),
  password: z.string().min(8).max(128)
})

export const dateRangeSchema = z.object(rangeFields).refine((value) => value.checkOut > value.checkIn, {
  message: 'Check-out must be after check-in',
  path: ['checkOut']
})

export const guestSchema = z.object({
  adults: z.number().int().min(1).max(20),
  children: z.number().int().min(0).max(20)
})

export const localeQuerySchema = z.object({
  locale: localeSchema.optional().default('en')
})

export const availabilityQuerySchema = z.object({
  villaId: z.string().uuid(),
  ...rangeFields
}).refine((value) => value.checkOut > value.checkIn, rangeRefine)

const quoteRequestObject = z.object({
  villaId: z.string().uuid(),
  ...rangeFields,
  adults: z.number().int().min(1).max(20),
  children: z.number().int().min(0).max(20)
})

export const quoteRequestSchema = quoteRequestObject.refine((value) => value.checkOut > value.checkIn, rangeRefine)

export const bookingRequestSchema = quoteRequestObject.extend({
  source: z.enum(['website', 'whatsapp']),
  guestName: z.string().trim().min(2).max(120),
  guestEmail: z.string().email().max(254),
  guestPhone: z.string().trim().max(30).optional(),
  notes: z.string().trim().max(1000).optional()
}).refine((value) => value.checkOut > value.checkIn, rangeRefine)

export const bookingLookupSchema = z.object({
  code: z.string().uuid()
})

export const paymentCheckoutSchema = z.object({
  code: z.string().uuid(),
  locale: localeSchema.optional().default('en')
})

export type LoginInput = z.infer<typeof loginSchema>
export type DateRangeInput = z.infer<typeof dateRangeSchema>
export type GuestInput = z.infer<typeof guestSchema>
export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>
export type BookingRequestInput = z.infer<typeof bookingRequestSchema>
