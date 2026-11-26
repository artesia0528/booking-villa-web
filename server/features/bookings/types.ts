export type BookingErrorCode = 'booking_conflict' | 'booking_invalid' | 'booking_not_found' | 'booking_transition_invalid'

export class BookingError extends Error {
  constructor(message: string, readonly code: BookingErrorCode) {
    super(message)
  }
}
