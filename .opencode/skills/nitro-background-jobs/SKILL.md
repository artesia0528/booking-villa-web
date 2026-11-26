---
name: nitro-background-jobs
description: "Implement reliable scheduled and background work for Nuxt/Nitro, including iCal synchronization, exchange-rate refresh, expired booking-hold cleanup, retries, locking and observability. Use for scheduled tasks or asynchronous processing."
---

# Nitro Background Jobs

## Documentation and deployment check
- Check current Nuxt/Nitro documentation for `experimental.tasks`, task registration, task invocation, runtime support, and exact config/API for the installed versions.
- Treat experimental task APIs as experimental. Before relying on them in production, verify the target deployment adapter/host runs scheduled tasks and whether schedules run once or per application instance.
- If the deployment cannot guarantee scheduling, document a reliable external cron/worker alternative. Do not claim an in-process schedule is durable across restarts or serverless instances.

## Project jobs
- iCal synchronization: fetch configured feeds safely, parse and deduplicate events, update external availability, record last-sync timestamps, and preserve direct bookings.
- Exchange rates: refresh rates through the rates-provider interface; retain the last known good rate on provider outage and record freshness/source.
- Expired holds: find due holds and transition/release them transactionally. Reconcile payment state before releasing where necessary; never free inventory solely because of a stale local assumption.

## Reliability
- Every task must be idempotent and safe to retry. Use stable source/event identifiers and unique constraints.
- Prevent overlapping executions with a database-backed lock/advisory lock or another deployment-appropriate distributed lock. Ensure lock expiry/recovery is safe.
- Apply timeouts, bounded retries with backoff, response-size limits, and explicit failure states. Do not retry permanent validation/authentication failures indefinitely.
- Use batches/pagination for large datasets; avoid holding one long transaction during remote network requests.
- Fetch remote resources outside database transactions, then persist a validated result in a short transaction.
- Keep jobs isolated from request-scoped mutable state. Do not send large unbounded work into a serverless request lifecycle.

## Observability
- Log job name, run ID, start/end, counts, duration, safe error category, and last-success timestamp. Do not log secrets or guest PII.
- Surface task failures and stale sync timestamps to admin. Distinguish never synced, successfully synced, partial failure, and stale data.
- Add metrics/alerts or document the monitoring gap for failed payment reconciliation, stale calendars, and expired holds.

## Validation
Test repeat runs, partial failures, provider timeouts, duplicate calendar items, expired/confirmed payment race conditions, concurrent task runs, lock recovery, and timezone handling.
