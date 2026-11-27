import { lte, sql } from 'drizzle-orm'
import { db } from '../../db'
import { rateLimitCounters } from '../../db/schema'

export async function consumeRateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now()
  const expired = sql`${rateLimitCounters.windowStart} <= ${now - windowMs}`
  const [row] = await db.insert(rateLimitCounters).values({
    key,
    windowStart: now,
    count: 1
  }).onConflictDoUpdate({
    target: rateLimitCounters.key,
    set: {
      windowStart: sql`case when ${expired} then ${now} else ${rateLimitCounters.windowStart} end`,
      count: sql`case when ${expired} then 1 else ${rateLimitCounters.count} + 1 end`
    },
    setWhere: sql`${expired} or ${rateLimitCounters.count} < ${limit}`
  }).returning({ count: rateLimitCounters.count })

  return row ? row.count <= limit : false
}

export async function cleanupRateLimits() {
  const rows = await db.delete(rateLimitCounters)
    .where(lte(rateLimitCounters.updatedAt, new Date(Date.now() - 86_400_000)))
    .returning({ key: rateLimitCounters.key })

  return rows.length
}
