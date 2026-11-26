---
name: testing-quality
description: "Design and run unit, integration, component and end-to-end tests for the Nuxt villa booking application. Use whenever changing domain logic, APIs, database behavior, authentication, payments, availability, forms or user journeys."
---

# Testing and Quality Engineering

## Test strategy
- Inspect the existing test runner and scripts before adding dependencies. Prefer the project's Vitest setup; consult current official Vitest, Vue Test Utils, and Playwright docs before changing their configuration or APIs.
- Choose the lowest-level test that gives meaningful confidence: pure unit tests for calculations/state transitions, repository/integration tests for persistence and transactions, component tests for UI behavior, and Playwright for critical user journeys.
- Do not create tests that merely restate implementation details. Assert observable outcomes, invariants, and failure behavior.

## Critical scenarios
- Pricing: season boundaries, special days, weekends, minimum nights, extra guests, fees, tax inclusivity/exclusivity, integer rounding, discounts, and rule precedence.
- Availability: adjacent stays are allowed with half-open `[check-in, check-out)` ranges; overlapping active bookings are rejected; concurrent booking attempts cannot both succeed; expired holds release inventory.
- Booking lifecycle: valid and invalid state transitions, source tracking, guest checkout, WhatsApp approval behavior, cancellation, and idempotent operations.
- Payment: valid/invalid webhook credentials, duplicate callbacks, out-of-order callbacks, provider status reconciliation, amount/reference mismatch, expiry, failed payment, and refund recording.
- Auth: unauthenticated access, admin versus staff permissions, direct API access, session expiry, trusted origins, and rate limiting.
- iCal/jobs: duplicate imports, malformed feeds, timezone conversion, stale sync markers, retry behavior, concurrent task execution, and safe failure.
- i18n/SEO: localized URLs, metadata, canonical/hreflang behavior, and locale-specific date/currency formatting.

## Test quality rules
- Use deterministic clocks and fixed fixtures for date/time-sensitive tests. Do not depend on the machine's timezone or current date.
- Use integer IDR assertions; never use floating-point money assertions.
- Prefer isolated test databases or transaction-safe test setup. Do not run destructive tests against production data.
- Mock external providers at the provider interface, not deep inside domain services. Include at least one integration test using a mocked payment provider.
- Keep tests readable and name them by behavior. Add regression tests for every fixed defect.
- Avoid snapshots as the only test for meaningful pricing, booking, or security behavior.

## Completion gate
Run relevant tests, then the full available test suite for cross-cutting changes. Run lint, formatting, and type checks. Report exact commands and outcomes; do not claim tests passed if they were not run.
