import { toUserRoles } from '#shared/auth/roles'
import { useAuth } from '~/features/auth/composables/useAuth'

function safeRedirect(value: unknown) {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//')) {
    return undefined
  }

  return value
}

export default defineNuxtRouteMiddleware(async (to) => {
  const localePath = useLocalePath()
  const { data: session } = await useAuth()
  const redirect = safeRedirect(to.query.redirect)

  if (!session.value) {
    return navigateTo({
      path: localePath({ name: 'admin-login' }),
      query: redirect ? { redirect } : undefined
    })
  }

  const roles = toUserRoles(session.value.user.role)

  if (!roles.includes('admin') && !roles.includes('staff')) {
    return navigateTo(localePath({ name: 'index' }))
  }
})
