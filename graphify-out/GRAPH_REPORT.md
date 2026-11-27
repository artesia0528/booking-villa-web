# Graph Report - booking-villa-web  (2026-11-27)

## Corpus Check
- 282 files · ~98,976 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .css 1)

## Summary
- 1195 nodes · 2099 edges · 116 communities (76 shown, 26 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 17 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9f3b9e59`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- payments/repository.ts
- schemas/index.ts
- types/index.ts
- useBookingRequest
- marketing.ts
- calculator.ts
- villas/service.ts
- schema/index.ts
- Database
- What You Must Do When Invoked
- ops.test.ts
- mocks/index.ts
- package.json
- dependencies
- integrations.ts
- ops/service.ts
- aliases
- [slug].vue
- DESIGN.md
- LoginForm.vue
- scripts
- bookings/repository.ts
- quote.ts
- devDependencies
- xendit.ts
- PaymentStatusCard.vue
- graphify reference: extra exports and benchmark
- availability/repository.ts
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
- bookings/index.ts
- Better Auth Integration and Security
- graphify reference: query, path, explain
- Nuxt 4 and Vue Engineering
- Testing and Quality Engineering
- SiteFooter.vue
- WhatsAppButton.vue
- requests/service.ts
- villas/index.vue
- CurrencySwitcher.vue
- @lucide/vue
- SeasonBadge.vue
- Input.vue
- seo/index.ts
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
- vue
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
- SiteHeader.vue
- { signIn, signOut }
- AdminBookingTable.vue
- usePaymentStatus
- bookings/[code].vue
- admin/index.vue
- BookingRequestForm.vue
- useAdminBookings
- VillaGallery.vue
- booking/[code].vue
- locale-parity.test.ts
- minimal.vue
- opencode.json
- PlaceholderNote.vue
- checkout.vue
- drizzle-kit
- @tailwindcss/vite

## God Nodes (most connected - your core abstractions)
1. `drizzle-orm` - 27 edges
2. `simulateLatency()` - 18 edges
3. `parseInput()` - 17 edges
4. `vue` - 15 edges
5. `vitest` - 15 edges
6. `createBooking()` - 15 edges
7. `PaymentStatus` - 15 edges
8. `db` - 13 edges
9. `BookingError` - 13 edges
10. `createCheckout()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `booking()` --calls--> `createBooking()`  [EXTRACTED]
  tests/integration/payments.test.ts → server/features/bookings/service.ts
- `PaymentRecord` --references--> `PaymentStatus`  [EXTRACTED]
  server/features/payments/repository.ts → shared/types/index.ts
- `CreateBookingData` --references--> `BookingSource`  [EXTRACTED]
  server/features/bookings/repository.ts → shared/types/index.ts
- `booking()` --calls--> `createBooking()`  [EXTRACTED]
  tests/integration/ops.test.ts → server/features/bookings/service.ts
- `PaymentEventResult` --references--> `PaymentStatus`  [EXTRACTED]
  server/features/payments/types.ts → shared/types/index.ts

## Import Cycles
- None detected.

## Communities (116 total, 26 thin omitted)

### Community 0 - "payments/repository.ts"
Cohesion: 0.13
Nodes (31): transitionBookingStatusWith(), reconcileDuePayments(), reconcilePayment(), findBookingForPayment(), findPaymentByBookingCode(), findPaymentByBookingId(), findPaymentByReference(), insertPayment() (+23 more)

### Community 1 - "schemas/index.ts"
Cohesion: 0.07
Nodes (41): better-auth, @better-auth/drizzle-adapter, auth, trustedOrigins, requireBookingPermission(), requireRole(), requireSession(), BOOKING_STATUS (+33 more)

### Community 2 - "types/index.ts"
Cohesion: 0.06
Nodes (45): AdminBookingRow, BookingRecord, findContentBlocks(), findContentPages(), BlockRow, getContentPage(), groupBlocks(), listContentBlocks() (+37 more)

### Community 3 - "useBookingRequest"
Cohesion: 0.46
Nodes (7): addDays(), today(), useBookingRequest(), message(), quoteInput(), refreshQuote(), submit()

### Community 4 - "marketing.ts"
Cohesion: 0.09
Nodes (33): assetDir, blocks, Database, media, pages, seedBlocks(), seedMarketing(), seedMedia() (+25 more)

### Community 5 - "calculator.ts"
Cohesion: 0.11
Nodes (27): CreateBookingData, addLine(), bps(), buildTotals(), CalculatedNight, calculateNights(), calculateQuote(), datesBetween() (+19 more)

### Community 6 - "villas/service.ts"
Cohesion: 0.14
Nodes (24): escapeXml(), locales, urlEntry(), findActiveVillas(), findGalleryItems(), findHeroImages(), findImages(), findTranslations() (+16 more)

### Community 7 - "schema/index.ts"
Cohesion: 0.12
Nodes (23): drizzle-orm, discounts, fees, taxRules, bookingPriceLines, bookingPriceSnapshots, bookingSource, bookingStatus (+15 more)

### Community 8 - "Database"
Cohesion: 0.08
Nodes (22): Booking Lifecycle, Date rules, Payment flow, Transitions, Admin bootstrap, Booking invariants, Database, Local PostgreSQL (+14 more)

### Community 9 - "What You Must Do When Invoked"
Cohesion: 0.08
Nodes (24): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+16 more)

### Community 10 - "ops.test.ts"
Cohesion: 0.19
Nodes (5): postgres, vitest, client, createBooking(), booking()

### Community 11 - "mocks/index.ts"
Cohesion: 0.06
Nodes (44): useAvailability(), getBlockedRanges(), useCurrency(), ExchangeRateSnapshot, getExchangeRates(), useFaqs(), listFaqs(), useGallery() (+36 more)

### Community 12 - "package.json"
Cohesion: 0.11
Nodes (17): name, private, type, eslint, nuxt, @nuxt/eslint, @nuxt/fonts, @nuxt/hints (+9 more)

### Community 13 - "dependencies"
Cohesion: 0.10
Nodes (20): dependencies, better-auth, @better-auth/drizzle-adapter, class-variance-authority, clsx, drizzle-orm, eslint, @lucide/vue (+12 more)

### Community 14 - "integrations.ts"
Cohesion: 0.22
Nodes (8): calendarEvents, calendarSourceKind, calendarSources, displayCurrency, exchangeRates, paymentEvents, paymentProvider, paymentStatus

### Community 15 - "ops/service.ts"
Cohesion: 0.19
Nodes (14): withAdvisoryLock(), rateLimitCounters, cleanupRateLimits(), consumeRateLimit(), Details, expireHoldsTask(), log(), opsSweepTask() (+6 more)

### Community 16 - "aliases"
Cohesion: 0.12
Nodes (15): aliases, components, composables, lib, ui, utils, $schema, style (+7 more)

### Community 17 - "[slug].vue"
Cohesion: 0.13
Nodes (14): anchors, config, { data: villa, error, pending }, facilities, faqItems, hero, imageUrl, localePath (+6 more)

### Community 18 - "DESIGN.md"
Cohesion: 0.07
Nodes (25): 0. Visual Design First, 10. Page Blueprints (summary), 11. Content and Mock Data Rules, 12. Motion and Accessibility, 13. Design Review Gate, 14. Anti-AI-Slop Checklist, 15. Component Rule, 1. Brand Principles (+17 more)

### Community 19 - "LoginForm.vue"
Cohesion: 0.24
Nodes (7): authClient, error, form, pending, props, { t }, useAuth()

### Community 20 - "scripts"
Cohesion: 0.17
Nodes (12): scripts, build, db:check, db:generate, db:migrate, db:seed, dev, generate (+4 more)

### Community 21 - "bookings/repository.ts"
Cohesion: 0.21
Nodes (13): client, db, bookings, expireStaleHolds(), findBookingByCode(), findBookingPriceLines(), insertBooking(), Transaction (+5 more)

### Community 22 - "quote.ts"
Cohesion: 0.08
Nodes (34): vue-router, CurrencyCode, QuotePlaceholderFlags, addDays(), AvailabilityReason, checkAvailability(), eachDate(), isRangeBlocked() (+26 more)

### Community 23 - "devDependencies"
Cohesion: 0.20
Nodes (10): devDependencies, drizzle-kit, @nuxtjs/i18n, tailwindcss, @tailwindcss/vite, tsx, @types/node, typescript (+2 more)

### Community 24 - "xendit.ts"
Cohesion: 0.08
Nodes (34): zod, getPaymentProvider(), HandleWebhookInput, PaymentProvider, PaymentProviderError, PaymentProviderErrorCode, ProviderWebhookEvent, getPayment() (+26 more)

### Community 25 - "PaymentStatusCard.vue"
Cohesion: 0.22
Nodes (7): displayLocale, emit, { locale, t }, noteKey, props, status, tones

### Community 26 - "graphify reference: extra exports and benchmark"
Cohesion: 0.22
Nodes (8): graphify reference: extra exports and benchmark, Step 6b - Wiki (only if --wiki flag), Step 7 - Neo4j export (only if --neo4j or --neo4j-push flag), Step 7a - FalkorDB export (only if --falkordb or --falkordb-push flag), Step 7b - SVG export (only if --svg flag), Step 7c - GraphML export (only if --graphml flag), Step 7d - MCP server (only if --mcp flag), Step 8 - Token reduction benchmark (only if total_words > 5000)

### Community 27 - "availability/repository.ts"
Cohesion: 0.15
Nodes (14): findBookingBlocks(), findCalendarBlocks(), checkAvailability(), CheckAvailabilityInput, BASE_CURRENCY, BOOKING_SOURCES, BUSINESS_TIMEZONE, DISPLAY_CURRENCIES (+6 more)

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
Cohesion: 0.25
Nodes (7): account, accountRelations, session, sessionRelations, user, userRelations, verification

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

### Community 47 - "bookings/index.ts"
Cohesion: 0.18
Nodes (17): payments, adminQuery(), bookingFields, filters(), findAdminBookingRow(), findAdminBookings(), approveAdminRequest(), cancelAdminBooking() (+9 more)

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

### Community 54 - "requests/service.ts"
Cohesion: 0.26
Nodes (8): findBookingVilla(), BookingError, BookingErrorCode, createContactRequest(), RequestRow, toSummary(), toValues(), ContactRequestInput

### Community 55 - "villas/index.vue"
Cohesion: 0.29
Nodes (6): { data: content }, {
  data: villas,
  error,
  pending,
}, featuredVilla, introImage, introImageAlt, { t, locale }

### Community 56 - "CurrencySwitcher.vue"
Cohesion: 0.40
Nodes (4): emit, options, props, { t }

### Community 57 - "@lucide/vue"
Cohesion: 0.20
Nodes (6): emit, props, emit, props, { t }, @lucide/vue

### Community 58 - "SeasonBadge.vue"
Cohesion: 0.50
Nodes (3): props, { t }, tones

### Community 59 - "Input.vue"
Cohesion: 0.67
Nodes (3): emit, onInput(), props

### Community 60 - "seo/index.ts"
Cohesion: 0.31
Nodes (6): safeJson(), useJsonLd(), usePageSeo(), BreadcrumbItem, buildBreadcrumbJsonLd(), buildFaqJsonLd()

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

### Community 68 - "DateRangePicker.vue"
Cohesion: 0.15
Nodes (10): days, emit, intlLocale, monthLabel, props, selectDate(), { t, locale }, today (+2 more)

### Community 71 - "vue"
Cohesion: 0.18
Nodes (8): emit, id, props, BookingAction, redirectTo, route, { t }, vue

### Community 91 - "SiteHeader.vue"
Cohesion: 0.32
Nodes (7): bookingTarget, { displayCurrency }, localePath, menuOpen, navItems, route, { t }

### Community 101 - "AdminBookingTable.vue"
Cohesion: 0.25
Nodes (5): columns, emit, localePath, props, { t }

### Community 102 - "usePaymentStatus"
Cohesion: 0.43
Nodes (5): usePaymentStatus(), message(), pay(), refresh(), startPolling()

### Community 103 - "bookings/[code].vue"
Cohesion: 0.29
Nodes (5): admin, code, localePath, route, { t }

### Community 104 - "admin/index.vue"
Cohesion: 0.29
Nodes (4): admin, sourceOptions, statusOptions, { t }

### Community 105 - "BookingRequestForm.vue"
Cohesion: 0.33
Nodes (5): displayLocale, emit, { locale }, props, request

### Community 106 - "useAdminBookings"
Cohesion: 0.90
Nodes (5): useAdminBookings(), loadDetail(), loadList(), message(), update()

### Community 107 - "VillaGallery.vue"
Cohesion: 0.40
Nodes (3): photos, props, track

### Community 108 - "booking/[code].vue"
Cohesion: 0.50
Nodes (3): code, route, { t }

## Knowledge Gaps
- **493 isolated node(s):** `$schema`, `plugin`, `props`, `props`, `shapeClass` (+488 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 595 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `drizzle-orm` connect `schema/index.ts` to `schema/auth.ts`, `payments/repository.ts`, `types/index.ts`, `marketing.ts`, `villas/service.ts`, `ops.test.ts`, `package.json`, `integrations.ts`, `bookings/index.ts`, `ops/service.ts`, `bookings/repository.ts`, `xendit.ts`, `availability/repository.ts`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Why does `vue` connect `vue` to `useBookingRequest`, `usePaymentStatus`, `bookings/[code].vue`, `admin/index.vue`, `BookingRequestForm.vue`, `mocks/index.ts`, `package.json`, `seo/index.ts`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Why does `@lucide/vue` connect `@lucide/vue` to `DateRangePicker.vue`, `AdminBookingTable.vue`, `bookings/[code].vue`, `VillaGallery.vue`, `package.json`, `[slug].vue`, `SiteHeader.vue`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **What connects `$schema`, `plugin`, `props` to the rest of the system?**
  _493 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `payments/repository.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1349527665317139 - nodes in this community are weakly interconnected._
- **Should `schemas/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07130333138515488 - nodes in this community are weakly interconnected._
- **Should `types/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06120218579234973 - nodes in this community are weakly interconnected._