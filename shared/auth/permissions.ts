import { createAccessControl } from 'better-auth/plugins/access'
import { adminAc, defaultStatements } from 'better-auth/plugins/admin/access'
import type { UserRole } from '../types'

export const statement = {
  ...defaultStatements,
  villa: ['create', 'update', 'delete'],
  booking: ['read', 'update'],
  pricing: ['update'],
  season: ['update'],
  tax: ['update']
} as const

export const ac = createAccessControl(statement)

export const roles = {
  admin: ac.newRole({
    ...adminAc.statements,
    villa: ['create', 'update', 'delete'],
    booking: ['read', 'update'],
    pricing: ['update'],
    season: ['update'],
    tax: ['update']
  }),
  staff: ac.newRole({
    villa: ['create', 'update'],
    booking: ['read', 'update']
  })
}

export const DEFAULT_USER_ROLE: UserRole = 'staff'
