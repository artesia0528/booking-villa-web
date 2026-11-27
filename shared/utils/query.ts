import type { LocationQueryValue } from 'vue-router'

export interface SearchQueryState {
  checkIn?: string
  checkOut?: string
  adults: number
  children: number
}

export interface QuerySource {
  [key: string]: LocationQueryValue | LocationQueryValue[] | undefined
}

function first(value: LocationQueryValue | LocationQueryValue[] | undefined): string | undefined {
  const raw = Array.isArray(value) ? value[0] : value
  return raw ? String(raw) : undefined
}

function isoDate(value: string | undefined): string | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined
  const date = new Date(`${value}T00:00:00Z`)
  if (Number.isNaN(date.valueOf()) || date.toISOString().slice(0, 10) !== value) return undefined
  return value
}

function count(value: string | undefined, fallback: number, min: number, max: number): number {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? Math.min(max, Math.max(min, Math.trunc(parsed))) : fallback
}

export function parseSearchQuery(source: QuerySource): SearchQueryState {
  const checkIn = isoDate(first(source.checkIn))
  const rawCheckOut = isoDate(first(source.checkOut))
  const checkOut = checkIn && rawCheckOut && rawCheckOut > checkIn ? rawCheckOut : undefined
  return {
    checkIn,
    checkOut,
    adults: count(first(source.adults), 2, 1, 20),
    children: count(first(source.children), 0, 0, 20)
  }
}

export function serializeSearchQuery(state: SearchQueryState): Record<string, string> {
  const query: Record<string, string> = {}
  if (state.checkIn) query.checkIn = state.checkIn
  if (state.checkOut) query.checkOut = state.checkOut
  if (state.adults !== 2) query.adults = String(state.adults)
  if (state.children !== 0) query.children = String(state.children)
  return query
}
