import type { AvailabilityBlock, AvailabilityResult } from '../../../shared/types'
import { findBookingBlocks, findCalendarBlocks } from './repository'

export interface CheckAvailabilityInput {
  villaId: string
  checkIn: string
  checkOut: string
}

export async function checkAvailability(input: CheckAvailabilityInput): Promise<AvailabilityResult> {
  if (input.checkOut <= input.checkIn) {
    throw new Error('Check-out must be after check-in')
  }

  const [bookingRows, calendarRows] = await Promise.all([
    findBookingBlocks(input.villaId, input.checkIn, input.checkOut),
    findCalendarBlocks(input.villaId, input.checkIn, input.checkOut)
  ])

  const blocks: AvailabilityBlock[] = [
    ...bookingRows.map((row) => ({ ...row, source: 'booking' as const })),
    ...calendarRows.map((row) => ({ ...row, source: 'calendar' as const }))
  ].sort((a, b) => a.checkIn.localeCompare(b.checkIn) || a.checkOut.localeCompare(b.checkOut))

  return {
    ...input,
    available: blocks.length === 0,
    blocks
  }
}
