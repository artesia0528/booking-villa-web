# Graph Report - booking-villa-web  (2026-11-27)

## Corpus Check
- 223 files · ~90,839 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .css 1)

## Summary
- 1016 nodes · 1754 edges · 97 communities (61 shown, 22 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9f3b9e59`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- payments/repository.ts
- schemas/index.ts
- types/index.ts
- vue
- marketing.ts
- calculator.ts
- villas/service.ts
- bookings.ts
- Database
- What You Must Do When Invoked
- vitest
- content/service.ts
- package.json
- dependencies
- integrations.ts
- ops.test.ts
- aliases
- [slug].vue
- DESIGN.md
- LoginForm.vue
- scripts
- schema/index.ts
- pricing/repository.ts
- devDependencies
- xendit.ts
- PaymentStatusCard.vue
- graphify reference: extra exports and benchmark
- constants/index.ts
- Drizzle and PostgreSQL Engineering
- Villa Booking Domain
- Xendit Payment Integration
- Frontend Design
- schema/auth.ts
- pages/index.vue
- Component Design System Governance
- Fullstack Architecture Review
- Fullstack Security
- Nitro Background Jobs
- Nuxt SEO, i18n, and Performance
- Villa Design System
- Villa Pricing Engine
- AGENTS.md
- LanguageSwitcher.vue
- Button.vue
- error.vue
- BookingSummaryCard.vue
- admin.vue
- Better Auth Integration and Security
- graphify reference: query, path, explain
- Nuxt 4 and Vue Engineering
- Testing and Quality Engineering
- SiteFooter.vue
- WhatsAppButton.vue
- villas/index.vue
- CurrencySwitcher.vue
- GuestPicker.vue
- SeasonBadge.vue
- Input.vue
- VillaCard.vue
- cn.ts
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- email/types.ts
- BookingButton.vue
- DateRangePicker.vue
- SourceBadge.vue
- Badge.vue
- Select.vue
- layouts.d.ts
- graphify.js
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- tsconfig.json
- AppSection.vue
- ArchImage.vue
- PriceBreakdown.vue
- SectionHeading.vue
- StickyBookingBar.vue
- Label.vue
- COMPONENTS.md
- extraction-spec.md
- { signIn, signOut }

## God Nodes (most connected - your core abstractions)
1. `drizzle-orm` - 27 edges
2. `parseInput()` - 17 edges
3. `createBooking()` - 15 edges
4. `PaymentStatus` - 15 edges
5. `db` - 13 edges
6. `BookingError` - 13 edges
7. `createCheckout()` - 13 edges
8. `scripts` - 12 edges
9. `vitest` - 12 edges
10. `checkAvailability()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `booking()` --calls--> `createBooking()`  [EXTRACTED]
  tests/integration/ops.test.ts → server/features/bookings/service.ts
- `booking()` --calls--> `createBooking()`  [EXTRACTED]
  tests/integration/payments.test.ts → server/features/bookings/service.ts
- `PaymentRecord` --references--> `PaymentStatus`  [EXTRACTED]
  server/features/payments/repository.ts → shared/types/index.ts
- `CreateBookingData` --references--> `Quote`  [EXTRACTED]
  server/features/bookings/repository.ts → shared/types/index.ts
- `PaymentEventResult` --references--> `PaymentStatus`  [EXTRACTED]
  server/features/payments/types.ts → shared/types/index.ts

## Import Cycles
- None detected.

## Communities (97 total, 22 thin omitted)

### Community 0 - "payments/repository.ts"
Cohesion: 0.11
Nodes (33): transitionBookingStatusWith(), reconcileDuePayments(), reconcilePayment(), findBookingForPayment(), findPaymentByBookingCode(), findPaymentByBookingId(), findPaymentByReference(), insertPayment() (+25 more)

### Community 1 - "schemas/index.ts"
Cohesion: 0.05
Nodes (68): better-auth, @better-auth/drizzle-adapter, auth, trustedOrigins, requireBookingPermission(), requireRole(), requireSession(), findBookingBlocks() (+60 more)

### Community 2 - "types/index.ts"
Cohesion: 0.08
Nodes (36): bookingPriceSnapshots, bookings, payments, AdminBookingRow, adminQuery(), bookingFields, filters(), findAdminBookingRow() (+28 more)

### Community 3 - "vue"
Cohesion: 0.05
Nodes (36): BookingAction, useAdminBookings(), loadDetail(), loadList(), message(), update(), displayLocale, emit (+28 more)

### Community 4 - "marketing.ts"
Cohesion: 0.09
Nodes (33): assetDir, blocks, Database, media, pages, seedBlocks(), seedMarketing(), seedMedia() (+25 more)

### Community 5 - "calculator.ts"
Cohesion: 0.09
Nodes (31): findBookingVilla(), addLine(), bps(), buildTotals(), CalculatedNight, calculateNights(), calculateQuote(), datesBetween() (+23 more)

### Community 6 - "villas/service.ts"
Cohesion: 0.13
Nodes (26): escapeXml(), locales, urlEntry(), findActiveVillas(), findGalleryItems(), findHeroImages(), findImages(), findTranslations() (+18 more)

### Community 7 - "bookings.ts"
Cohesion: 0.18
Nodes (11): user, bookingPriceLines, bookingSource, bookingStatus, priceLineKind, bookingRequests, bookingRequestStatus, localeCode (+3 more)

### Community 8 - "Database"
Cohesion: 0.08
Nodes (22): Booking Lifecycle, Date rules, Payment flow, Transitions, Admin bootstrap, Booking invariants, Database, Local PostgreSQL (+14 more)

### Community 9 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 10 - "vitest"
Cohesion: 0.22
Nodes (3): postgres, vitest, client

### Community 11 - "content/service.ts"
Cohesion: 0.13
Nodes (20): findContentBlocks(), findContentPages(), BlockRow, getContentPage(), groupBlocks(), listContentBlocks(), PageRow, pickLocale() (+12 more)

### Community 12 - "package.json"
Cohesion: 0.09
Nodes (20): name, private, type, drizzle-kit, eslint, nuxt, @nuxt/eslint, @nuxt/fonts (+12 more)

### Community 13 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, better-auth, @better-auth/drizzle-adapter, class-variance-authority, clsx, drizzle-orm, eslint, @lucide/vue (+12 more)

### Community 14 - "integrations.ts"
Cohesion: 0.22
Nodes (8): calendarEvents, calendarSourceKind, calendarSources, displayCurrency, exchangeRates, paymentEvents, paymentProvider, paymentStatus

### Community 15 - "ops.test.ts"
Cohesion: 0.18
Nodes (15): withAdvisoryLock(), expireStaleHolds(), cleanupRateLimits(), consumeRateLimit(), Details, expireHoldsTask(), log(), opsSweepTask() (+7 more)

### Community 16 - "aliases"
Cohesion: 0.12
Nodes (15): aliases, components, composables, lib, ui, utils, $schema, style (+7 more)

### Community 17 - "[slug].vue"
Cohesion: 0.04
Nodes (37): bookingTarget, localePath, menuOpen, navItems, route, { t }, emit, props (+29 more)

### Community 18 - "DESIGN.md"
Cohesion: 0.15
Nodes (11): Accessibility, Anti-AI-Slop Checklist, Bali Character, Brand Principles, Component Rule, CTA Hierarchy, Design Tokens, Layout (+3 more)

### Community 19 - "LoginForm.vue"
Cohesion: 0.24
Nodes (7): authClient, error, form, pending, props, { t }, useAuth()

### Community 20 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:check, db:generate, db:migrate, db:seed, dev, generate (+4 more)

### Community 21 - "schema/index.ts"
Cohesion: 0.27
Nodes (7): drizzle-orm, client, db, contentBlockKind, contentBlocks, contentPages, rateLimitCounters

### Community 22 - "pricing/repository.ts"
Cohesion: 0.29
Nodes (8): discounts, fees, taxRules, pricingSettings, seasonalRates, seasonKind, specialDayRates, villas

### Community 23 - "devDependencies"
Cohesion: 0.20
Nodes (10): devDependencies, drizzle-kit, @nuxtjs/i18n, tailwindcss, @tailwindcss/vite, tsx, @types/node, typescript (+2 more)

### Community 24 - "xendit.ts"
Cohesion: 0.11
Nodes (26): zod, HandleWebhookInput, PaymentProvider, PaymentProviderError, PaymentProviderErrorCode, getPayment(), getSession(), mapPaymentStatus() (+18 more)

### Community 25 - "PaymentStatusCard.vue"
Cohesion: 0.22
Nodes (7): displayLocale, emit, { locale, t }, noteKey, props, status, tones

### Community 26 - "graphify reference: extra exports and benchmark"
Cohesion: 0.22
Nodes (8): graphify reference: extra exports and benchmark, Step 6b - Wiki (only if --wiki flag), Step 7 - Neo4j export (only if --neo4j or --neo4j-push flag), Step 7a - FalkorDB export (only if --falkordb or --falkordb-push flag), Step 7b - SVG export (only if --svg flag), Step 7c - GraphML export (only if --graphml flag), Step 7d - MCP server (only if --mcp flag), Step 8 - Token reduction benchmark (only if total_words > 5000)

### Community 27 - "constants/index.ts"
Cohesion: 0.22
Nodes (8): BASE_CURRENCY, BOOKING_SOURCES, BUSINESS_TIMEZONE, DISPLAY_CURRENCIES, HOLD_MINUTES, INVENTORY_BLOCKING_STATUSES, LOCALE_CODES, USER_ROLES

### Community 28 - "Drizzle and PostgreSQL Engineering"
Cohesion: 0.25
Nodes (7): Completion gate, Concurrency and booking integrity, Documentation and inspection, Drizzle and PostgreSQL Engineering, Migrations and seeds, Repository boundaries, Schema principles

### Community 29 - "Villa Booking Domain"
Cohesion: 0.25
Nodes (7): Before completion, Booking paths, Domain invariants, Holds and concurrency, iCal and external availability, Lifecycle and transitions, Villa Booking Domain

### Community 30 - "Xendit Payment Integration"
Cohesion: 0.25
Nodes (7): Documentation-first rule, Payment creation invariants, Provider boundary, Refunds and failure handling, Tests, Webhook processing, Xendit Payment Integration

### Community 31 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 32 - "schema/auth.ts"
Cohesion: 0.29
Nodes (6): account, accountRelations, session, sessionRelations, userRelations, verification

### Community 33 - "pages/index.vue"
Cohesion: 0.18
Nodes (10): { data: content }, { data: gallery }, {
  data: villas,
  error,
  pending,
  refresh: refreshVillas,
}, faqItems, heroAlt, heroImage, leadVilla, localePath (+2 more)

### Community 34 - "Component Design System Governance"
Cohesion: 0.29
Nodes (6): Accessibility and quality, Completion, Component Design System Governance, Mandatory preflight, Required catalog concepts, Reuse rules

### Community 35 - "Fullstack Architecture Review"
Cohesion: 0.29
Nodes (6): Dependency direction, Do not, Fullstack Architecture Review, Review checklist, Review context, Review output

### Community 36 - "Fullstack Security"
Cohesion: 0.29
Nodes (6): Data and uploads, Fullstack Security, Output, Payment and webhook safety, Required approach, Server-side controls

### Community 37 - "Nitro Background Jobs"
Cohesion: 0.29
Nodes (6): Documentation and deployment check, Nitro Background Jobs, Observability, Project jobs, Reliability, Validation

### Community 38 - "Nuxt SEO, i18n, and Performance"
Cohesion: 0.29
Nodes (6): Completion gate, Documentation first, Internationalization, Nuxt SEO, i18n, and Performance, Performance and accessibility, SEO

### Community 39 - "Villa Design System"
Cohesion: 0.29
Nodes (6): Anti-AI-slop hard constraints, Final visual review, Project visual direction, Source of truth, UI implementation workflow, Villa Design System

### Community 40 - "Villa Pricing Engine"
Cohesion: 0.29
Nodes (6): Core contract, One shared representation, Rule definition and precedence, Season and calendar data, Tests, Villa Pricing Engine

### Community 41 - "AGENTS.md"
Cohesion: 0.33
Nodes (4): Commands, Config quirks, graphify, Project

### Community 42 - "LanguageSwitcher.vue"
Cohesion: 0.40
Nodes (5): onUpdate(), options, props, switchLocalePath, { t, locale, locales }

### Community 43 - "Button.vue"
Cohesion: 0.33
Nodes (5): ButtonSize, ButtonVariant, buttonVariants, props, class-variance-authority

### Community 44 - "error.vue"
Cohesion: 0.33
Nodes (5): description, localePath, props, { t }, title

### Community 45 - "BookingSummaryCard.vue"
Cohesion: 0.33
Nodes (4): displayLocale, { locale, t }, props, tones

### Community 46 - "admin.vue"
Cohesion: 0.40
Nodes (5): localePath, route, showHeader, signOut(), { t }

### Community 48 - "Better Auth Integration and Security"
Cohesion: 0.33
Nodes (5): Before implementation, Better Auth Integration and Security, Implementation workflow, Project-specific contract, Security requirements

### Community 49 - "graphify reference: query, path, explain"
Cohesion: 0.33
Nodes (5): For /graphify explain, For /graphify path, graphify reference: query, path, explain, Step 0 — Constrained query expansion (REQUIRED before traversal), Step 1 — Traversal

### Community 50 - "Nuxt 4 and Vue Engineering"
Cohesion: 0.33
Nodes (5): Architecture rules, First steps, Nuxt 4 and Vue Engineering, Nuxt-specific checks, Quality gate

### Community 51 - "Testing and Quality Engineering"
Cohesion: 0.33
Nodes (5): Completion gate, Critical scenarios, Test quality rules, Test strategy, Testing and Quality Engineering

### Community 52 - "SiteFooter.vue"
Cohesion: 0.60
Nodes (4): bookingTarget, links, localePath, { t }

### Community 53 - "WhatsAppButton.vue"
Cohesion: 0.40
Nodes (4): classes, config, href, props

### Community 55 - "villas/index.vue"
Cohesion: 0.40
Nodes (4): { data: content }, { data: villas, error, pending }, localePath, { t, locale }

### Community 56 - "CurrencySwitcher.vue"
Cohesion: 0.50
Nodes (3): emit, options, { t }

### Community 58 - "SeasonBadge.vue"
Cohesion: 0.50
Nodes (3): props, { t }, tones

### Community 59 - "Input.vue"
Cohesion: 0.67
Nodes (3): emit, onInput(), props

### Community 61 - "VillaCard.vue"
Cohesion: 0.67
Nodes (3): localePath, props, to

### Community 63 - "graphify reference: add a URL and watch a folder"
Cohesion: 0.50
Nodes (3): For /graphify add, For --watch, graphify reference: add a URL and watch a folder

### Community 64 - "graphify reference: commit hook and native CLAUDE.md integration"
Cohesion: 0.50
Nodes (3): For git commit hook, For native CLAUDE.md integration, graphify reference: commit hook and native CLAUDE.md integration

### Community 65 - "graphify reference: incremental update and cluster-only"
Cohesion: 0.50
Nodes (3): For --cluster-only, For --update (incremental re-extraction), graphify reference: incremental update and cluster-only

## Knowledge Gaps
- **448 isolated node(s):** `props`, `props`, `props`, `classes`, `emit` (+443 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 544 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `drizzle-orm` connect `schema/index.ts` to `schema/auth.ts`, `payments/repository.ts`, `types/index.ts`, `schemas/index.ts`, `marketing.ts`, `villas/service.ts`, `bookings.ts`, `vitest`, `content/service.ts`, `package.json`, `integrations.ts`, `ops.test.ts`, `pricing/repository.ts`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Why does `@lucide/vue` connect `[slug].vue` to `vue`, `package.json`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Why does `vue` connect `vue` to `package.json`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **What connects `props`, `props`, `props` to the rest of the system?**
  _448 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `payments/repository.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10823311748381129 - nodes in this community are weakly interconnected._
- **Should `schemas/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.051535087719298246 - nodes in this community are weakly interconnected._
- **Should `types/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08115942028985507 - nodes in this community are weakly interconnected._