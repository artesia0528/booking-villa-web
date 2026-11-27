import { randomUUID } from 'node:crypto'
import { withAdvisoryLock } from '../../db'
import { expireStaleHolds } from '../bookings'
import { reconcileDuePayments } from '../payments'
import { cleanupRateLimits } from './rate-limit'

const LOCK_KEY = 2026112601

type Details = Record<string, string | number>

function log(level: 'info' | 'error', job: string, runId: string, event: string, details: Details = {}) {
  const line = JSON.stringify({ level, job, runId, event, ...details })

  if (level === 'error') console.error(line)
  else console.info(line)
}

async function runLocked<T extends Details>(job: string, fn: () => Promise<T>): Promise<T> {
  const runId = randomUUID()
  const startedAt = Date.now()

  log('info', job, runId, 'start')

  try {
    const result = await withAdvisoryLock(LOCK_KEY, fn)
    log('info', job, runId, 'success', { ...result, durationMs: Date.now() - startedAt })
    return result
  } catch (error) {
    log('error', job, runId, 'error', {
      durationMs: Date.now() - startedAt,
      errorCategory: error instanceof Error ? error.name : 'unknown'
    })
    throw error
  }
}

export async function reconcilePaymentsTask() {
  return runLocked('payments:reconcile', async () => {
    const results = await reconcileDuePayments()

    return { reconciled: results.length }
  })
}

export async function expireHoldsTask() {
  return runLocked('bookings:expire-holds', async () => {
    const expired = await expireStaleHolds()

    return { expired: expired.length }
  })
}

export async function opsSweepTask() {
  return runLocked('ops:sweep', async () => {
    const reconciled = await reconcileDuePayments()
    const expired = await expireStaleHolds()
    const cleaned = await cleanupRateLimits()

    return { reconciled: reconciled.length, expired: expired.length, cleaned }
  })
}
