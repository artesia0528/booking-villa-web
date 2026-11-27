import { simulateLatency } from '../../../mocks/latency'
import { units } from '../../../mocks/units'
import type { Photo } from '#shared/types'

export async function listUnitPhotos(unitId: string): Promise<Photo[]> {
  await simulateLatency()
  const unit = units.find((item) => item.id === unitId || item.slug === unitId)
  return structuredClone(unit?.photos ?? [])
}
