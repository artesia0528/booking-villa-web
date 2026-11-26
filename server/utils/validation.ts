import { createError } from 'h3'
import type { ZodType } from 'zod'

export function parseInput<T>(schema: ZodType<T>, value: unknown): T {
  const result = schema.safeParse(value)

  if (!result.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid request',
      data: {
        issues: result.error.issues.map((issue) => ({
          path: issue.path,
          message: issue.message
        }))
      }
    })
  }

  return result.data
}
