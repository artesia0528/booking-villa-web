import { drizzleAdapter } from '@better-auth/drizzle-adapter'
import { betterAuth } from 'better-auth'
import { admin as adminPlugin } from 'better-auth/plugins'
import { ac, DEFAULT_USER_ROLE, roles } from '#shared/auth/permissions'
import * as schema from '../../db/schema'
import { db } from '~~/server/db'

const trustedOrigins = (process.env.BETTER_AUTH_TRUSTED_ORIGINS ?? 'http://localhost:3000')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

export const auth = betterAuth({
  appName: 'Villa Booking',
  baseURL: process.env.BETTER_AUTH_URL ?? 'http://localhost:3000',
  basePath: '/api/auth',
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins,
  database: drizzleAdapter(db, { provider: 'pg', schema }),
  emailAndPassword: {
    enabled: true,
    disableSignUp: true,
    minPasswordLength: 8,
    maxPasswordLength: 128
  },
  rateLimit: {
    enabled: true,
    window: 60,
    max: 100,
    customRules: {
      '/sign-in/email': { window: 60, max: 5 },
      '/request-password-reset': { window: 60, max: 5 }
    }
  },
  advanced: {
    cookiePrefix: 'villa',
    database: { generateId: 'uuid' }
  },
  plugins: [
    adminPlugin({
      ac,
      roles,
      defaultRole: DEFAULT_USER_ROLE
    })
  ]
})
