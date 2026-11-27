import type { BookingSource, BookingStatus, PaymentStatus, PriceLine } from './index'

export interface AdminBookingSummary {
  code: string
  status: BookingStatus
  source: BookingSource
  villaId: string
  villaSlug: string
  villaName: string
  checkIn: string
  checkOut: string
  adults: number
  children: number
  guestName: string
  guestEmail: string
  guestPhone: string | null
  totalIdr: number
  paymentStatus: PaymentStatus | null
  createdAt: string
}

export interface AdminBookingDetail extends AdminBookingSummary {
  notes: string | null
  holdExpiresAt: string | null
  confirmedAt: string | null
  cancelledAt: string | null
  subtotalIdr: number
  feesIdr: number
  discountIdr: number
  taxIdr: number
  lines: PriceLine[]
}

export interface AdminBookingList {
  items: AdminBookingSummary[]
  total: number
  limit: number
  offset: number
}
