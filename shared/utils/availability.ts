import type { AvailabilityRange } from '../types/public'

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/

export function parseDateOnly(value: string): Date | null {
  if (!DATE_ONLY.test(value)) return null
  const date = new Date(`${value}T00:00:00Z`)
  if (Number.isNaN(date.valueOf()) || date.toISOString().slice(0, 10) !== value) return null
  return date
}

export function toDateOnly(date: Date): string {
  return date.toISOString().slice(0, 10)
}

export function addDays(value: string, count: number): string {
  const date = parseDateOnly(value)
  if (!date) return value
  date.setUTCDate(date.getUTCDate() + count)
  return toDateOnly(date)
}

export function nightsBetween(checkIn: string, checkOut: string): number {
  const start = parseDateOnly(checkIn)
  const end = parseDateOnly(checkOut)
  if (!start || !end) return 0
  return Math.max(0, Math.round((end.valueOf() - start.valueOf()) / 86_400_000))
}

export function eachDate(checkIn: string, checkOut: string): string[] {
  const nights = nightsBetween(checkIn, checkOut)
  return Array.from({ length: nights }, (_, index) => addDays(checkIn, index))
}

export function isRangeBlocked(checkIn: string, checkOut: string, blocks: AvailabilityRange[]): boolean {
  if (nightsBetween(checkIn, checkOut) < 1) return true
  return blocks.some((block) => checkIn < block.endDate && checkOut > block.startDate)
}

export type AvailabilityReason = 'blocked' | 'min_nights' | 'invalid' | null

export function checkAvailability(
  checkIn: string,
  checkOut: string,
  minNights: number,
  blocks: AvailabilityRange[]
): AvailabilityReason {
  const nights = nightsBetween(checkIn, checkOut)
  if (!nights) return 'invalid'
  if (nights < minNights) return 'min_nights'
  if (isRangeBlocked(checkIn, checkOut, blocks)) return 'blocked'
  return null
}

export function calendarDayState(
  date: string,
  today: string,
  blocks: AvailabilityRange[]
): { isPast: boolean; isBlocked: boolean; isToday: boolean } {
  return {
    isPast: date < today,
    isBlocked: blocks.some((block) => date >= block.startDate && date < block.endDate),
    isToday: date === today
  }
}
