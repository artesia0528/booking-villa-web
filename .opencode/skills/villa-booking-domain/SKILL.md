---
name: villa-booking-domain
description: "Implement the villa reservation domain: booking lifecycle, guest checkout, availability, date ranges, holds, booking sources, WhatsApp requests, external channels, and double-booking prevention. Use for any booking or availability feature or schema change."
---

# Villa Booking Domain

## Domain invariants
- Treat a stay as a half-open date interval `[check_in, check_out)`. Check-out is not an occupied night; adjacent stays may meet on the same date.
- Check-in/check-out are PostgreSQL `DATE` values, not timestamps. Villa-specific check-in/out clock times are configuration.
- Business rules use `Asia/Makassar` (WITA, UTC+8). Persist actual timestamps in UTC and display in WITA. A guest's timezone is informational only and must not alter booking dates.
- A booking belongs to a villa/unit (use the project's actual inventory model). Define exactly which statuses consume inventory and keep the same definition in services, queries, and database constraints.
- Booking source is always recorded as `website`, `whatsapp`, or `booking_com`; never infer it later from notes.
- Guests do not need an account. Keep a nullable `userId` extension point if the schema calls for it; do not force guest registration.

## Booking paths
1. Direct booking: validate requested dates and guest counts; calculate a server-side quote; create a temporary inventory hold; create payment from the persisted price snapshot; confirm only after verified payment state.
2. WhatsApp/request form: persist as a pending request. Do not silently treat an unapproved request as a confirmed booking. When admin approves it, transition it into an inventory-blocking state atomically and handle conflicts clearly.
3. Booking.com: use configured external URL for the guest-facing link. Imported iCal availability is asynchronous and not real-time; show last-sync status in admin and avoid claiming instant synchronization.

## Holds and concurrency
- Holds have an explicit expiry timestamp and are released by a cleanup process. Payment expiry and hold expiry must be reconciled safely.
- Availability checks in application code are for user feedback only. Final conflict protection must be enforced in PostgreSQL with a GiST exclusion constraint on unit and `daterange(check_in, check_out, '[)')`, using `btree_gist` as required.
- Add the exclusion constraint through a custom SQL migration if the ORM does not model it. Ensure its partial predicate matches the explicitly documented inventory-blocking statuses.
- Create/approve/confirm/cancel flows must use transactions and handle constraint violations as expected business conflicts, not generic server errors.
- Test concurrent attempts against a real PostgreSQL test database where feasible; mocks cannot prove exclusion-constraint behavior.

## Lifecycle and transitions
- Write down the state machine before implementing it. Model temporary holds, pending WhatsApp requests, confirmed bookings, cancellations, and expirations explicitly.
- Reject illegal transitions in the domain service. Keep provider/payment status separate from booking status.
- Make operations idempotent when retried by an HTTP client, webhook, scheduler, or admin action.
- Never release a valid hold just because a browser did not return from the payment page. Use verified provider status and a server-side expiry/reconciliation process.

## iCal and external availability
- Treat imported iCal as untrusted external content and follow `fullstack-security` for SSRF protections.
- Parse using a standards-compliant library where appropriate; preserve all-day date semantics and timezone correctness.
- Store source and sync timestamps; make imports repeatable and deduplicate external events. Do not overwrite direct booking data with an external calendar event.
- Export only the intended calendar data; do not leak guest PII.

## Before completion
Check edge cases around adjacent dates, leap days, daylight/timezone conversions, holds expiring during payment, request approval conflicts, duplicate webhooks, and repeated iCal imports. Update domain docs and tests when state semantics change.
