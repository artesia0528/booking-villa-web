---
name: fullstack-architecture-review
description: "Review feature boundaries, dependency direction, server/client separation, service/repository responsibilities, duplication, maintainability and deployment assumptions in this Nuxt fullstack booking system. Use for phase reviews, cross-feature changes and before merging."
---

# Fullstack Architecture Review

## Review context
Read the project prompt, current phase, `DESIGN.md`, `docs/COMPONENTS.md`, and relevant feature `index.ts` exports before reviewing. Treat those files and the user's explicit requirements as the source of truth.

## Dependency direction
- Expected direction: pages -> feature public APIs -> shared. Features must not reach into another feature's private implementation.
- Keep UI presentation under `app/`; server domain orchestration under `server/features`; persistence under repositories/`server/db`; provider SDK details under `server/providers`.
- API handlers are adapters, not business services. Vue components are not a place for domain logic or direct DB access.
- Pure domain calculations (pricing, tax, date rules, state transitions) should be independently testable.
- Use provider interfaces for payment, email, storage, and exchange rates. Provider-specific details must not leak into domain services.

## Review checklist
- Are responsibilities placed in the right layer?
- Are imports using public feature entry points?
- Is the server/client boundary safe? Are secrets and DB modules impossible to import into client code?
- Are shared Zod schemas/types truly shared and free of server-only dependencies?
- Are transaction boundaries explicit for multi-step state changes?
- Are date, time, money, and locale conventions consistent?
- Are provider calls isolated, retryable where safe, and idempotent?
- Are error types and API response contracts consistent?
- Are tests located at the appropriate unit/integration/E2E level?
- Are files/functions within the project size targets unless there is a documented reason?
- Are new abstractions genuinely reducing duplication rather than adding indirection?
- Are migrations and scheduled tasks compatible with the deployment target?

## Do not
- Do not refactor unrelated areas while implementing a phase feature.
- Do not add generic frameworks or layers without at least two concrete use cases.
- Do not duplicate schemas, pricing logic, authorization checks, or price formatting.
- Do not accept an application-only invariant when the database or provider is the required authority.

## Review output
Classify findings as blocker, high, medium, or low. For each, cite file/path and explain impact plus a practical fix. Separate confirmed defects from risks/assumptions. End with the checks actually performed and remaining gaps.
