import type { Amenity, Unit } from '../shared/types/public'
import { photos } from './photos'

const amenities: Amenity[] = [
  { id: 'amenity-pool', labelKey: 'units.amenities.pool', category: 'outdoor', isPlaceholder: true },
  { id: 'amenity-wifi', labelKey: 'units.amenities.wifi', category: 'indoor', isPlaceholder: true },
  { id: 'amenity-kitchen', labelKey: 'units.amenities.kitchen', category: 'indoor', isPlaceholder: true },
  { id: 'amenity-air', labelKey: 'units.amenities.airConditioning', category: 'indoor', isPlaceholder: true },
  { id: 'amenity-parking', labelKey: 'units.amenities.parking', category: 'access', isPlaceholder: true },
  { id: 'amenity-breakfast', labelKey: 'units.amenities.breakfast', category: 'service', isPlaceholder: true }
]

const base = {
  villaId: '11111111-1111-4111-8111-111111111111',
  checkInTime: '15:00',
  checkOutTime: '11:00',
  bookingComUrl: null,
  isPlaceholder: true,
  amenities,
  photos
}

export const units: Unit[] = [
  {
    ...base,
    id: '21111111-1111-4111-8111-111111111111',
    slug: 'beachfront-main-villa',
    nameKey: 'units.mock.main.name',
    summaryKey: 'units.mock.main.summary',
    descriptionKey: 'units.mock.main.description',
    heroPhoto: photos[0] ?? null,
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 2,
    baseNightlyIdr: 2_400_000,
    minNights: 3
  },
  {
    ...base,
    id: '31111111-1111-4111-8111-111111111111',
    slug: 'garden-suite',
    nameKey: 'units.mock.garden.name',
    summaryKey: 'units.mock.garden.summary',
    descriptionKey: 'units.mock.garden.description',
    heroPhoto: photos[1] ?? null,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
    baseNightlyIdr: 1_300_000,
    minNights: 2
  },
  {
    ...base,
    id: '41111111-1111-4111-8111-111111111111',
    slug: 'poolside-suite',
    nameKey: 'units.mock.poolside.name',
    summaryKey: 'units.mock.poolside.summary',
    descriptionKey: 'units.mock.poolside.description',
    heroPhoto: photos[3] ?? null,
    maxGuests: 3,
    bedrooms: 1,
    bathrooms: 1,
    baseNightlyIdr: 1_650_000,
    minNights: 2
  }
]
