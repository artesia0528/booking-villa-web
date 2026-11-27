# Pricing

All pricing is server-side. Client totals are never trusted and display currencies are estimates only.

## Contract

- Money is integer IDR. Percentage math uses basis points and rounds half-up once per rule with `floor((amount * bps + 5000) / 10000)`.
- Dates are `YYYY-MM-DD` business dates in `Asia/Makassar`. Date-only values are never converted through local machine time.
- A night is a date in `[check-in, check-out)`. Checkout is not charged.

## Precedence

1. Villa base nightly rate.
2. Highest-priority active season covering that night. Ties use later start date, then id. The season line is the difference from base.
3. Special-day override for that date. If several exist, the highest rate wins; ties use id. It replaces the season rate for that night, not both.
4. Weekend uplift on the resulting nightly rate. Weekend means Friday and Saturday.
5. Extra guests beyond `included_guests`, charged per night.
6. Active fees: per-night fees multiply nights; other fees are flat.
7. Active length-of-stay discount with the highest `discount_bps` for the stay. Discounts do not compound.
8. Active taxes, applied exclusively to accommodation-after-discount or accommodation-after-discount-plus-fees per `applies_to`.
9. Grand total.

## Verification

`isVerified` is true only when the base rate, settings, and every applied season, special day, fee, tax, and discount are marked verified. Seed data is deliberately unverified until a human confirms it.

## Snapshot

Booking creation persists the calculated totals and line items with the booking. Later edits to rates or rules never change an existing booking quote.

## Public endpoint

`POST /api/quotes` accepts `villaId`, `checkIn`, `checkOut`, `adults`, and `children`, and returns the canonical quote breakdown consumed by checkout, confirmation, and admin.

Public quote, booking, checkout, and availability endpoints are limited per hashed client IP and route by `server/middleware/rate-limit.ts` using the shared `rate_limit_counters` table. Keep proxy or platform rate limiting as the outer layer before launch.
