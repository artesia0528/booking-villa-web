import type { CurrencyCode, LocaleCode } from '../types'

const TIMEZONE = 'Asia/Makassar'
const INTL_LOCALE: Record<LocaleCode, string> = { en: 'en-US', id: 'id-ID' }

function intlLocale(locale: string): string {
  return locale === 'en' || locale === 'id' ? INTL_LOCALE[locale] : locale
}

function dateOnly(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
  const date = new Date(`${value}T00:00:00+08:00`)
  return Number.isNaN(date.valueOf()) ? null : date
}

export function formatMoney(amount: number, currency: CurrencyCode = 'IDR', locale = 'id-ID') {
  return new Intl.NumberFormat(intlLocale(locale), {
    style: 'currency',
    currency,
    maximumFractionDigits: 0
  }).format(amount)
}

export function formatCurrencyEstimate(
  amountIdr: number,
  currency: CurrencyCode,
  rate: number,
  locale: LocaleCode = 'en'
) {
  return formatMoney(Math.round(amountIdr * rate), currency, locale)
}

export function formatNumber(value: number, locale: LocaleCode = 'en') {
  return new Intl.NumberFormat(intlLocale(locale), { maximumFractionDigits: 0 }).format(value)
}

export function formatDate(value: string, locale: LocaleCode = 'en') {
  const date = dateOnly(value)
  if (!date) return value
  return new Intl.DateTimeFormat(intlLocale(locale), {
    dateStyle: 'medium',
    timeZone: TIMEZONE
  }).format(date)
}

export function formatDateRange(checkIn: string, checkOut: string, locale: LocaleCode = 'en') {
  return `${formatDate(checkIn, locale)} – ${formatDate(checkOut, locale)}`
}
