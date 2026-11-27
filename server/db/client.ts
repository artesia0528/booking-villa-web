import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from './schema'

const connectionString = process.env.DATABASE_URL ?? 'postgres://postgres:postgres@localhost:5432/booking_villa'
const client = postgres(connectionString, { max: 4 })

export const db = drizzle(client, { schema })

export async function withAdvisoryLock<T>(key: number, fn: () => Promise<T>): Promise<T> {
  const reserved = await client.reserve()

  await reserved`select pg_advisory_lock(${key}::bigint)`

  try {
    return await fn()
  } finally {
    try {
      await reserved`select pg_advisory_unlock(${key}::bigint)`
    } finally {
      reserved.release()
    }
  }
}
