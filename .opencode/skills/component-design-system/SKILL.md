---
name: component-design-system
description: "Govern reusable Vue and shadcn-vue components, component catalog entries, props/slots/variants, design tokens and duplication checks for the villa project. Use before creating, modifying or replacing any UI component."
---

# Component Design System Governance

## Mandatory preflight
1. Read `DESIGN.md` and `docs/COMPONENTS.md` (or the project's actual catalog location).
2. Search `components/ui`, `components/shared`, and all relevant `app/features/*/components` directories for an existing component that can be reused or extended.
3. Inspect existing variants, props, slots, composables, and usage sites before proposing a new abstraction.
4. Check current official shadcn-vue/shadcn-nuxt and Tailwind CSS v4 docs before using their APIs, installation patterns, or configuration.

## Reuse rules
- Prefer reuse or extension through props, slots, and variants. Do not create near-duplicates to make a single page easier.
- Use `components/ui` for low-level primitives, `components/shared` for cross-feature business-neutral UI, and feature component folders for domain-specific presentation.
- Keep domain calculations out of templates and visual components. A display component renders already-computed data; it does not independently calculate booking prices, taxes, date availability, or permissions.
- Keep component APIs typed and minimal. Avoid boolean-prop explosions, vague names, and unnecessary wrappers.
- Apply project design tokens; do not leave untouched default shadcn styles.
- Maintain `docs/COMPONENTS.md` whenever components are added, removed, renamed, or materially changed. Include purpose, location, variants/props, and intended reuse scope.

## Required catalog concepts
Check whether these already exist before implementing: `AppSection`, `SectionHeading`, `ArchImage`, `PriceBreakdown`, `DateRangePicker`, `GuestPicker`, `SourceBadge`, `SeasonBadge`, `CurrencySwitcher`, `LanguageSwitcher`, `BookingButton`, `StickyBookingBar`, `DataTable` wrapper, and `EmptyState`.

## Accessibility and quality
- Interactive targets must be at least 44px where specified in DESIGN.md.
- Provide labels, keyboard interaction, visible focus, semantic HTML, and accessible names. Icon-only buttons require accessible labels.
- Handle loading, empty, error, disabled, and validation states where relevant.
- Use stable component keys and avoid hydration-unsafe IDs or browser-only code during SSR.
- Respect reduced motion and do not add motion beyond the project's approved patterns without a clear reason.

## Completion
Update the catalog, check representative desktop/mobile states, and search for duplicate patterns introduced by the change. Explain why a new component is necessary when reuse was not viable.
