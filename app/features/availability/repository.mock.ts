import { availability } from '../../../mocks/availability'
import { simulateLatency } from '../../../mocks/latency'
import { units } from '../../../mocks/units'
import type { AvailabilityRange } from '#shared/types'

export async function getBlockedRanges(unitId: string): Promise<AvailabilityRange[]> {
  await simulateLatency()
  const unit = units.find((item) => item.id === unitId)
  return structuredClone(unit ? availability[unit.slug] ?? [] : [])
}
