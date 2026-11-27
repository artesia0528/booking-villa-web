import type { Photo } from '../shared/types/public'

export const photos: Photo[] = [
  { id: 'photo-exterior', src: '/images/villas/exterior.svg', altKey: 'units.photos.exterior', width: 1200, height: 1500, category: 'exterior', isHero: true, isPlaceholder: true },
  { id: 'photo-living', src: '/images/villas/living.svg', altKey: 'units.photos.living', width: 1200, height: 1500, category: 'interior', isHero: false, isPlaceholder: true },
  { id: 'photo-bedroom', src: '/images/villas/bedroom.svg', altKey: 'units.photos.bedroom', width: 1200, height: 1500, category: 'interior', isHero: false, isPlaceholder: true },
  { id: 'photo-pool', src: '/images/villas/pool.svg', altKey: 'units.photos.pool', width: 1200, height: 1500, category: 'outdoor', isHero: false, isPlaceholder: true },
  { id: 'photo-bath', src: '/images/villas/bath.svg', altKey: 'units.photos.bath', width: 1200, height: 1500, category: 'detail', isHero: false, isPlaceholder: true },
  { id: 'photo-breakfast', src: '/images/villas/breakfast.svg', altKey: 'units.photos.breakfast', width: 1200, height: 1500, category: 'detail', isHero: false, isPlaceholder: true }
]
