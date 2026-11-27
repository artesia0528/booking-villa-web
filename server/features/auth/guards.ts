import { createError, type H3Event } from 'h3'
import { toUserRoles } from '#shared/auth/roles'
import type { UserRole } from '#shared/types'
import { auth } from './auth'

export async function requireSession(event: H3Event) {
  const session = await auth.api.getSession({ headers: event.headers })

  if (!session?.user) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  }

  return session
}

export async function requireRole(event: H3Event, role: UserRole) {
  const session = await requireSession(event)
  const userRoles = toUserRoles(session.user.role)

  if (!userRoles.includes(role)) {
    throw createError({ statusCode: 403, statusMessage: 'Forbidden' })
  }

  return session
}

export async function requireBookingPermission(event: H3Event, action: 'read' | 'update') {
  const session = await requireSession(event)
  const result = await auth.api.userHasPermission({
    headers: event.headers,
    body: { permissions: { booking: [action] } }
  })

  if (!result.success) {
    throw createError({ statusCode: 403, statusMessage: 'Forbidden' })
  }

  return session
}
