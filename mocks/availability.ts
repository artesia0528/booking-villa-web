import type { AvailabilityRange } from '../shared/types/public'

export const availability: Record<string, AvailabilityRange[]> = {
  'beachfront-main-villa': [
    { startDate: '2026-12-24', endDate: '2026-12-27', reason: 'booking' },
    { startDate: '2027-01-02', endDate: '2027-01-05', reason: 'owner' }
  ],
  'garden-suite': [
    { startDate: '2026-12-31', endDate: '2027-01-02', reason: 'booking' }
  ],
  'poolside-suite': [
    { startDate: '2027-02-10', endDate: '2027-02-14', reason: 'maintenance' }
  ]
}
