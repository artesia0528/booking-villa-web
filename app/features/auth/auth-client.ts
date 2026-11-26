import { createAuthClient } from 'better-auth/vue'
import { adminClient } from 'better-auth/client/plugins'
import { ac, roles } from '#shared/auth/permissions'

export const authClient = createAuthClient({
  plugins: [adminClient({ ac, roles })]
})

export const { signIn, signOut } = authClient
