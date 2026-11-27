import { z } from 'zod'

const isoDate = z.string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Expected YYYY-MM-DD')
  .refine((value) => {
    const date = new Date(`${value}T00:00:00Z`)
    return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value
  }, 'Expected a valid calendar date')

export const publicSearchQuerySchema = z.object({
  checkIn: isoDate.optional(),
  checkOut: isoDate.optional(),
  adults: z.coerce.number().int().min(1).max(20).default(2),
  children: z.coerce.number().int().min(0).max(20).default(0)
}).refine((value) => !value.checkIn || !value.checkOut || value.checkOut > value.checkIn, {
  message: 'Check-out must be after check-in',
  path: ['checkOut']
})

export const contactFormSchema = z.object({
  guestName: z.string().trim().min(2).max(120),
  guestEmail: z.string().email().max(254),
  guestPhone: z.string().trim().max(30).optional(),
  message: z.string().trim().max(1000).optional(),
  checkIn: isoDate,
  checkOut: isoDate,
  adults: z.number().int().min(1).max(20),
  children: z.number().int().min(0).max(20),
  locale: z.enum(['en', 'id'])
}).refine((value) => value.checkOut > value.checkIn, {
  message: 'Check-out must be after check-in',
  path: ['checkOut']
})

export type PublicSearchQuery = z.infer<typeof publicSearchQuerySchema>
export type ContactFormInput = z.infer<typeof contactFormSchema>
