import type { UserRole } from '../types'

export function toUserRoles(value: unknown): UserRole[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is UserRole => item === 'admin' || item === 'staff')
  }

  return value === 'admin' || value === 'staff' ? [value] : []
}
