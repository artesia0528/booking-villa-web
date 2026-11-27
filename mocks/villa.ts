import type { Villa } from '../shared/types/public'
import { photos } from './photos'

export const villa: Villa = {
  id: '11111111-1111-4111-8111-111111111111',
  slug: 'beachfront-villa',
  nameKey: 'app.name',
  taglineKey: 'app.tagline',
  areaKey: 'units.villa.area',
  descriptionKey: 'units.villa.description',
  addressKey: 'units.villa.address',
  whatsappNumber: null,
  email: null,
  instagramUrl: null,
  mapEmbedUrl: null,
  amenities: [],
  photos: photos.slice(0, 4),
  isPlaceholder: true
}
