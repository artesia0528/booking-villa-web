---
name: villa-pricing-engine
description: "Design, implement and test the villa pricing, seasonal rate, special-day, weekend, extra-guest, fee, discount and tax calculation engine. Use whenever displaying, quoting, charging, snapshotting or editing booking prices."
---

# Villa Pricing Engine

## Core contract
- Implement pricing as deterministic pure functions wherever possible. Inputs must be explicit: villa/rate configuration, check-in/check-out dates, guest counts, locale-independent amounts, season rules, special-day rules, tax rules, and calculation options.
- Store and calculate money as integer IDR. Do not use floating-point values for money. Define one documented rounding rule and test it at every percentage/fee boundary.
- Never hardcode tax rates or future holiday dates in business logic. Read rates/rules from data and seed clearly marked placeholders requiring local accountant/authority verification.
- Produce a structured nightly breakdown and line items: base rate, season adjustment, special-day adjustment, weekend adjustment, extra guests, cleaning fee, length-of-stay discount, each tax, subtotal, and grand total as applicable.
- Persist an immutable price snapshot on the booking so later edits to villa rates, seasons, or tax rules cannot change historical bookings.

## Rule definition and precedence
- Before coding, inspect existing rules and write the calculation sequence/precedence into code documentation and tests. The project brief does not fully define how season, special-day, weekend, and discount rules combine; state the chosen assumption briefly before implementation rather than inventing an undocumented policy.
- Distinguish rate overrides from rate multipliers. Define what happens when multiple special-day rules overlap and whether a special-day rule replaces or compounds with a season/weekend adjustment.
- Minimum-night rules validate a stay; they do not silently change the rate.
- Apply fee/tax rules according to their configured `applies_to`, type, inclusive/exclusive setting, effective dates, and per-person semantics. Do not assume every tax applies to every line item.
- Keep rounding at the documented stage and avoid repeated rounding drift. Test inclusive and exclusive tax calculations separately.

## Season and calendar data
- Seasons and special days are data-driven, global or villa-specific as defined by schema. Support date ranges and effective dates explicitly.
- Approximate dry/rainy/high/peak season seed data is editable starter data, not a claim of authoritative annual dates.
- Nyepi, Galungan/Kuningan, public holidays, and long weekends change by year. Never extrapolate future dates as facts. Include a documented yearly verification/update process.
- WITA is the business timezone. Date-only holiday and stay rules must not shift when converted through UTC.

## One shared representation
- Use one canonical price-breakdown schema for quote, checkout, confirmation email, and admin. UI components may format it but must not independently recalculate it.
- Format display values using `Intl.NumberFormat` and the active locale; conversion to USD/EUR/AUD is display-only and clearly labeled estimate.
- Payment amount comes from the persisted booking snapshot on the server, never from client-submitted totals or converted display currencies.

## Tests
Cover season boundaries, overlapping rules, special-day precedence, weekend nights, leap years, min-night violations, extra guests, all tax modes, inclusive/exclusive tax, effective dates, integer rounding, discounts, empty/missing configuration, and immutable snapshots. Include table-driven tests for each rule combination.
