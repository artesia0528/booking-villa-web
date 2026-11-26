import { describe, expect, it } from 'vitest'
import { roles } from '../../shared/auth/permissions'
import { toUserRoles } from '../../shared/auth/roles'

describe('auth roles', () => {
  it('normalizes known roles only', () => {
    expect(toUserRoles(['admin', 'unknown', 'staff'])).toEqual(['admin', 'staff'])
    expect(toUserRoles('staff')).toEqual(['staff'])
    expect(toUserRoles(null)).toEqual([])
  })

  it('allows only admin to update money rules', () => {
    expect(roles.admin.authorize({ pricing: ['update'], season: ['update'], tax: ['update'] }).success).toBe(true)
    expect(roles.staff.authorize({ tax: ['update'] }).success).toBe(false)
  })

  it('allows staff to edit villas but not delete them', () => {
    expect(roles.staff.authorize({ villa: ['update'] }).success).toBe(true)
    expect(roles.staff.authorize({ villa: ['delete'] }).success).toBe(false)
  })
})
