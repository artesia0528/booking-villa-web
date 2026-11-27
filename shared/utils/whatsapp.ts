import type { LocaleCode } from '../types'

export interface WhatsAppMessageInput {
  villaName: string
  unitName?: string
  checkIn?: string
  checkOut?: string
  adults: number
  children: number
  locale: LocaleCode
}

export function buildWhatsAppMessage(input: WhatsAppMessageInput): string {
  const lines = input.locale === 'id'
    ? [`Halo ${input.villaName}, saya ingin bertanya tentang menginap.`]
    : [`Hello ${input.villaName}, I would like to ask about a stay.`]
  if (input.unitName) lines.push(`Unit: ${input.unitName}`)
  if (input.checkIn && input.checkOut) {
    lines.push(input.locale === 'id'
      ? `Tanggal: ${input.checkIn} sampai ${input.checkOut}`
      : `Dates: ${input.checkIn} to ${input.checkOut}`)
  }
  lines.push(input.locale === 'id'
    ? `Tamu: ${input.adults} dewasa, ${input.children} anak`
    : `Guests: ${input.adults} adults, ${input.children} children`)
  return lines.join('\n')
}

export function buildWhatsAppUrl(number: string, message: string): string {
  const digits = number.replace(/\D/g, '')
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : ''
}
