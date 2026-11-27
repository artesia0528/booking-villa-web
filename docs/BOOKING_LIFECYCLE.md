# Booking Lifecycle

Statuses are explicit and stored on every booking. Payment status is separate and must never replace booking status.

| Status | Meaning | Blocks inventory |
| --- | --- | --- |
| `hold` | Temporary direct-booking hold with expiry | Yes |
| `pending_request` | WhatsApp or manual request awaiting approval | No |
| `confirmed` | Approved stay, paid or manually authorized | Yes |
| `cancelled` | Cancelled by guest or admin | No |
| `expired` | Hold expired without verified payment | No |

Contact requests created by `POST /api/booking/requests` live in `booking_requests` with status `pending`, `approved`, `rejected`, or `expired`. They do not create a booking or block dates until an authorized admin approves them.

## Transitions

```text
new direct booking -> hold -> confirmed
                         \-> expired

new request -> pending_request -> confirmed
                             \-> cancelled

confirmed -> cancelled
```

- Direct booking creation must be transactional: validate dates, persist price snapshot, create `hold`, then create the payment intent.
- `hold -> confirmed` requires verified payment status from the payment provider.
- `hold -> expired` requires server-side hold expiry or provider expiry reconciliation, never browser navigation alone.
- `pending_request -> confirmed` requires admin approval and must fail clearly if dates now conflict.
- `pending_request -> cancelled` is an admin rejection or guest withdrawal.
- `confirmed -> cancelled` requires an authorized admin action.
- No transition leaves `hold` or `confirmed`. Terminal states are immutable.
- Availability reads are advisory. PostgreSQL exclusion constraints are the final conflict authority.

## Date rules

- Stays use half-open intervals `[check-in, check-out)`.
- Checkout day is not occupied and may be reused as another check-in.
- Business dates use `Asia/Makassar`; stored timestamps are UTC.

## Payment flow

- `POST /api/payments/checkout` reuses an existing pending payment for the same booking and returns the hosted Xendit checkout URL.
- Browser success/cancel redirects are informational only; `GET /api/payments/[code]` reads the authoritative database status.
- `POST /api/webhooks/xendit` verifies `x-callback-token`, re-fetches the session, checks amount and reference against the price snapshot, and for paid events re-fetches the payment before confirming.
- Webhook events are idempotent on `providerEventId`; duplicate or late failure events never downgrade a confirmed booking.
- `ops:sweep` runs every five minutes in `nuxt.config.ts`, reconciles due pending payments, then expires stale `hold` bookings; a Postgres advisory lock serializes all ops tasks across instances.
- Manual tasks are `payments:reconcile`, `bookings:expire-holds`, and `ops:sweep`; unsupported deployment targets must invoke `ops:sweep` from an authenticated external cron.
- Admin approval of `pending_request` bookings is available only through server-protected `/api/admin/bookings/*` endpoints; approval must handle date conflicts explicitly.
- Admin cancellation is available from `hold`, `pending_request`, and `confirmed` through the same protected API surface.
- Refunds remain deferred and must not be inferred from payment status.
