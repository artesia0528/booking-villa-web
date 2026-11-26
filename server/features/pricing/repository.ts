import { and, desc, eq, gte, isNull, lt, lte, or } from 'drizzle-orm'
import { db } from '../../db'
import { discounts, fees, pricingSettings, seasonalRates, specialDayRates, taxRules, villas } from '../../db/schema'
import type { PricingContext } from './types'

export async function findPricingContext(villaId: string, checkIn: string, checkOut: string, nights: number): Promise<PricingContext | null> {
  const [villa] = await db.select({
    id: villas.id,
    baseNightlyRateIdr: villas.baseNightlyRateIdr,
    isBaseRateVerified: villas.isBaseRateVerified
  }).from(villas).where(and(eq(villas.id, villaId), eq(villas.active, true))).limit(1)

  if (!villa) {
    return null
  }

  const [settings, seasons, specialDays, feeRows, taxRows, discountRows] = await Promise.all([
    db.select().from(pricingSettings).where(eq(pricingSettings.villaId, villaId)).orderBy(desc(pricingSettings.createdAt)).limit(1),
    db.select().from(seasonalRates).where(and(
      eq(seasonalRates.villaId, villaId),
      eq(seasonalRates.active, true),
      lte(seasonalRates.startDate, checkOut),
      gte(seasonalRates.endDate, checkIn)
    )),
    db.select().from(specialDayRates).where(and(
      eq(specialDayRates.villaId, villaId),
      gte(specialDayRates.date, checkIn),
      lt(specialDayRates.date, checkOut)
    )),
    db.select().from(fees).where(and(
      or(eq(fees.villaId, villaId), isNull(fees.villaId)),
      eq(fees.active, true)
    )),
    db.select().from(taxRules).where(and(
      or(eq(taxRules.villaId, villaId), isNull(taxRules.villaId)),
      eq(taxRules.active, true),
      or(isNull(taxRules.effectiveFrom), lte(taxRules.effectiveFrom, checkIn)),
      or(isNull(taxRules.effectiveTo), gte(taxRules.effectiveTo, checkOut))
    )),
    db.select().from(discounts).where(and(
      or(eq(discounts.villaId, villaId), isNull(discounts.villaId)),
      eq(discounts.active, true),
      lte(discounts.minNights, nights),
      or(isNull(discounts.effectiveFrom), lte(discounts.effectiveFrom, checkIn)),
      or(isNull(discounts.effectiveTo), gte(discounts.effectiveTo, checkOut))
    ))
  ])

  return {
    villaId,
    baseNightlyRateIdr: villa.baseNightlyRateIdr,
    isBaseRateVerified: villa.isBaseRateVerified,
    settings: settings[0] ?? {
      includedGuests: 2,
      extraGuestNightlyRateIdr: 0,
      weekendUpliftBps: 0,
      isVerified: false
    },
    seasons,
    specialDays,
    fees: feeRows,
    taxes: taxRows.map((row) => ({
      nameKey: row.nameKey,
      rateBps: row.rateBps,
      appliesTo: row.appliesTo === 'accommodation' ? 'accommodation' : 'total',
      isVerified: row.isVerified
    })),
    discounts: discountRows
  }
}
