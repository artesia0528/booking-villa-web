# Component Catalog

Use this catalog before creating or replacing UI. Reuse an existing component or extend it with a prop; add a new entry only when no entry fits.

| Component | Purpose | Status |
| --- | --- | --- |
| `Button` | Primary, secondary, and text actions | Phase 1 |
| `Input` | Native text-like form control | Phase 1 |
| `Label` | Form label | Phase 1 |
| `Badge` | Small status label with brand tones | Phase 1 |
| `Card` | Bordered surface | Phase 1 |
| `Select` | Native select control | Phase 1 |
| `AppSection` | Max-width page section | Phase 1 |
| `SectionHeading` | Eyebrow, title, description heading block | Phase 1 |
| `ArchImage` | Arch-shaped `NuxtImg` frame | Phase 1 |
| `PriceBreakdown` | Itemized price lines and total | Phase 1 |
| `DateRangePicker` | Native check-in/check-out inputs | Phase 1 |
| `GuestPicker` | Native adult/children inputs | Phase 1 |
| `SourceBadge` | Booking source label | Phase 1 |
| `SeasonBadge` | Season/status label | Phase 1 |
| `CurrencySwitcher` | Display currency selection | Phase 1 |
| `LanguageSwitcher` | EN/ID locale switch; `compact` variant for header/footer | Phase 1 |
| `BookingButton` | Direct-booking CTA; `compact` variant for header | Phase 1 |
| `StickyBookingBar` | Mobile sticky booking CTA | Phase 1 |
| `DataTable` | Admin table shell | Phase 1 |
| `EmptyState` | Empty content state | Phase 1 |
| `SiteHeader` | Public header with centered navigation, compact locale switch, grouped mobile menu, and booking CTA | Public phase, shared |
| `SiteFooter` | Public footer with brand, explore, and stay zones plus a pre-launch note | Public phase, shared |
| `ErrorState` | Error state with optional retry/action slot | Public phase, shared |
| `LoadingState` | Static loading placeholder without decorative motion | Public phase, shared |
| `FaqList` | Native accordion list for public FAQ content | Public phase, shared |
| `WhatsAppButton` | Host WhatsApp CTA with optional number and compact variant | Public phase, shared |
| `VillaCard` | Villa summary card with arch hero image, placeholder badge, and detail link | Public phase, villas feature |
| `VillaGallery` | Villa photo grid with localized alt text and empty fallback | Public phase, villas feature |
| `BookingRequestForm` | Guest date/guest form with quote and hold creation | Phase 5, booking feature |
| `BookingSummaryCard` | Read-only booking dates, source, and price snapshot | Phase 5, booking feature |
| `PaymentStatusCard` | Payment status, expiry, and pay-now action | Phase 5, payments feature |
| `AdminBookingTable` | Protected admin booking list with approve/cancel actions | Phase 6, admin feature |
| `AdminBookingDetail` | Protected admin booking detail, guest contact, and price snapshot | Phase 6, admin feature |

Layouts live in `app/layouts/`: `default.vue` wraps public routes with `SiteHeader` and `SiteFooter`; `admin.vue` provides the protected admin shell. Admin pages opt in with `definePageMeta({ layout: 'admin' })`. Public navigation intentionally excludes admin links; reach the admin area directly at `/admin/login`.
