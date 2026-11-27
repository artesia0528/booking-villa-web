import { createHash } from 'node:crypto'
import { consumeRateLimit } from '../features/ops'

const WINDOW_MS = 60_000

const rules = [
  { method: 'POST', path: '/api/quotes', limit: 30 },
  { method: 'POST', path: '/api/bookings', limit: 10 },
  { method: 'POST', path: '/api/payments/checkout', limit: 10 },
  { method: 'POST', path: '/api/booking/requests', limit: 10 },
  { method: 'GET', path: '/api/availability', limit: 60 }
]

export default defineEventHandler(async (event) => {
  const method = event.method.toUpperCase()
  const { pathname } = getRequestURL(event)
  const rule = rules.find(item => item.method === method && item.path === pathname)

  if (!rule) return

  const ip = getRequestIP(event, { xForwardedFor: true }) ?? 'unknown'
  const secret = useRuntimeConfig().betterAuthSecret
  const key = createHash('sha256')
    .update(`${method}|${pathname}|${ip}|${secret}`)
    .digest('hex')
  const allowed = await consumeRateLimit(key, rule.limit, WINDOW_MS)

  if (allowed) return

  setResponseHeader(event, 'retry-after', Math.ceil(WINDOW_MS / 1000))
  throw createError({ statusCode: 429, statusMessage: 'Too Many Requests' })
})
