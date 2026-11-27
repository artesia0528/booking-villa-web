import { simulateLatency } from '../../../mocks/latency'
import { units } from '../../../mocks/units'
import { villa } from '../../../mocks/villa'
import type { Unit, UnitSummary, Villa } from '#shared/types'

function summary(unit: Unit): UnitSummary {
  const { id, slug, nameKey, summaryKey, heroPhoto, maxGuests, bedrooms, bathrooms, baseNightlyIdr, minNights, isPlaceholder } = unit
  return { id, slug, nameKey, summaryKey, heroPhoto, maxGuests, bedrooms, bathrooms, baseNightlyIdr, minNights, isPlaceholder }
}

export async function listUnits(): Promise<UnitSummary[]> {
  await simulateLatency()
  return structuredClone(units.map(summary))
}

export async function getUnit(slug: string): Promise<Unit | null> {
  await simulateLatency()
  const unit = units.find((item) => item.slug === slug)
  return unit ? structuredClone(unit) : null
}

export async function getVilla(): Promise<Villa> {
  await simulateLatency()
  return structuredClone(villa)
}
