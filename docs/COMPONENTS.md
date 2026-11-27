# Component Catalog

Use this catalog before creating or replacing UI. Reuse an existing component or extend it with a prop; add a new entry only when no entry fits. UI icons come from `@lucide/vue`; do not hand-roll glyphs or use other icon sets.

| Component | Purpose | Key props / variants | Status |
| --- | --- | --- | --- |
| `Button` | Primary, secondary, WhatsApp, and text actions | `variant: direct \| whatsapp \| external \| primary \| secondary \| text`, `size: default \| compact \| large` | Foundation |
| `Input` | Native text-like form control | `type`, `min`, `max`, `invalid` | Foundation |
| `Label` | Persistent form label | `for`, `label` | Foundation |
| `Badge` | Small status label with brand tones | `tone: clay \| lagoon \| palm \| dune` | Foundation |
| `Card` | Border-only surface | none | Foundation |
| `Select` | Native select with generated label association | `modelValue`, `options`, `label` | Foundation |
| `AppSection` | Max-width page section | `as`, `tone: sand \| dune`, `compact` | Foundation |
| `SectionHeading` | Eyebrow, title, description heading block | `eyebrow`, `title`, `description`, `as: h1 \| h2`, `align` | Foundation |
| `ArchImage` | `NuxtImg` image frame with arch/rounded/none shapes | `src`, `alt`, `width`, `height`, `sizes`, `priority`, `shape: arch \| rounded \| none` | Foundation |
| `PriceBreakdown` | Itemized price lines, rates, total, and placeholder note | `lines`, `total`, `currency`, `locale`, `estimate` | Foundation |
| `DateRangePicker` | Accessible range calendar with blocked dates, today ring, and minimum stay helper | `checkIn`, `checkOut`, `minDate`, `minNights`, `blockedRanges`; emits date updates | Foundation |
| `GuestPicker` | 44px adult/children steppers with capacity limits | `adults`, `children`, `maxAdults`, `maxChildren`; emits updates | Foundation |
| `PlaceholderNote` | Dev-only visible placeholder marker | `label` | Foundation |
| `SourceBadge` | Booking source label | source | Existing |
| `SeasonBadge` | Season/status label | season | Existing |
| `CurrencySwitcher` | Display currency selection | `modelValue`, `compact` | Foundation |
| `LanguageSwitcher` | EN/ID locale switch | `compact` | Foundation |
| `BookingButton` | Direct-booking CTA | `to`, `label`, `variant`, `block`, `compact` | Foundation |
| `StickyBookingBar` | Mobile sticky booking CTA | `price`, `currency` | Foundation |
| `DataTable` | Admin table shell | slot | Existing |
| `EmptyState` | Empty content state | `title`, `description`, default slot | Foundation |
| `ErrorState` | Error state with optional action slot | `title`, `description` | Foundation |
| `LoadingState` | Calm loading placeholder | `label` | Foundation |
| `FaqList` | Accessible native accordion; also serves as the FaqAccordion pattern | `items` | Foundation |
| `WhatsAppButton` | Host WhatsApp CTA | `number`, `label`, `block`, `compact` | Foundation |
| `SiteHeader` | Public header with language, currency, navigation, and booking CTA | none | Foundation |
| `SiteFooter` | Public footer with navigation and booking CTA | none | Foundation |
| `UnitCard` | Unit summary card, whole card is one link | `unit` | Planned — page group A/B |
| `UnitFacts` | Guest, bedroom, bathroom facts row | `unit` | Planned — page group A/B |
| `UnitFilters` | Unit list filters | filter model | Planned — page group B |
| `SearchWidget` | Dates/guests search with URL update event | `checkIn`, `checkOut`, `adults`, `children`; emits search | Planned — page group A |
| `AvailabilityCalendar` | Calendar state display for unit detail | `blockedRanges`, `minNights`, selection model | Planned — page group A |
| `BookingWidget` | Composes date/guest selection, quote, and booking CTAs | quote and availability data; emits actions | Planned — page group A |
| `GalleryGrid` | Asymmetric photo grid | `photos`, `layout` | Planned — page group B |
| `Lightbox` | Focus-trapped photo dialog with counter and alt text | `photos`, `index` | Planned — page group B |
| `AmenityList` | Text/line amenity list without icon-in-circle rows | `amenities` | Planned — page group A |
| `ReviewPlaceholder` | Clearly labeled review placeholder; no invented ratings | none | Planned — page group A |
| `MapEmbed` | Map with graceful fallback when unavailable | `mapEmbedUrl`, `address` | Planned — page group B |
| `ContactForm` | Validated contact/request form | schema-backed form model | Planned — page group C |
| `BookingRequestForm` | Existing server-backed request form | see component | Existing |
| `BookingSummaryCard` | Read-only booking dates, source, and price snapshot | see component | Existing |
| `PaymentStatusCard` | Payment status, expiry, and pay-now action | see component | Existing |
| `AdminBookingTable` | Protected admin booking list | see component | Existing |
| `AdminBookingDetail` | Protected admin booking detail | see component | Existing |

Public pages are locale-prefixed and use `default` or `minimal` layouts. Checkout and booking status use `minimal` and `noindex`. Tier 1/2 page layouts wait for approved mockups in `/design/`; tier 3 pages follow `DESIGN.md` section 8.
