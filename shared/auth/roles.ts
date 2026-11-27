import type { UserRole } from '../types'

function isRole(value: unknown): value is UserRole {
  return value === 'admin' || value === 'staff'
}

export function toUserRoles(value: unknown): UserRole[] {
  const values = Array.isArray(value)
    ? value
    : typeof value === 'string'
      ? value.split(',')
      : []

  return values.map(item => typeof item === 'string' ? item.trim() : item).filter(isRole)
}
