# DESIGN.md

Source of truth for the villa direct-booking site. Every UI decision conforms to this file. Brand or layout changes update this document first.

## 0. Visual Design First

This project is designed visually before it is built. Order of work:

1. **Style tile and moodboard** (palette, type, photo direction, button hierarchy). Approved by the client.
2. **Key screens designed as mockups**, mobile first (375px) then desktop (1280px): Home, Unit detail, Unit list, Contact/request, Checkout, Booking status. Approved by the client. Saved in `/design/` (exported images or links) and listed in section 13.
3. **Slice in Nuxt with mock data only.** No database, auth, payment or admin work starts until the public UI is approved.
4. **Compare against the approved screens** before a page counts as done. Differences are fixed in code or the mockup is updated first. Never drift silently.

Rules:
- A page without an approved mockup is not built. Exception: tier 3 pages and supporting pages (section 9), which follow section 8 patterns and are approved on first implementation.
- Layout decisions are made in the mockup, not improvised during coding. If a gap appears, stop, update the mockup or this file, then continue.
- Data flows through typed repositories (`repository.mock.ts` now, API later). Components never import mock files directly, so swapping to real data changes no UI.
- Mock content is realistic but honest: unknown facts are visibly marked as placeholders (section 11).

## 1. Brand Principles

- Coastal tropical luxury: warm, calm, boutique, photo-led, generous whitespace, mobile-first.
- Feel like a private villa host, not an OTA marketplace or a generic resort template.
- Show the real place, real textures and verified details before making claims.
- Quiet confidence; never hype, fabricated urgency or invented social proof.

## 2. Design Tokens

These are the only brand colors. Do not introduce new hues without updating this file.

| Token | Value | Use |
| --- | --- | --- |
| `sand` | `#FAF6EF` | Primary background, warm surfaces |
| `ink` | `#2B2622` | Body text, dark overlays |
| `clay` | `#C2673F` | Decorative accents, hover, large emphasis |
| `clay-dark` | `#A8552F` | Primary CTA, focus emphasis |
| `lagoon` | `#2F6F73` | Secondary actions, links, calm accents |
| `palm` | `#6B7F5E` | Confirmation states, nature-adjacent accents |
| `dune` | `#E8DFD0` | Dividers, muted surfaces, borders |

### Contrast rules (measured against `sand`)

| Token | Ratio | Allowed use |
| --- | --- | --- |
| `ink` | > 12:1 | All text |
| `clay-dark` | ~4.8:1 | Text, buttons with `sand` label |
| `lagoon` | ~5.3:1 | Text, links, outline buttons |
| `clay` | ~3.7:1 | Large text (>= 24px), icons, borders, fills. Never small text. |
| `palm` | ~4.0:1 | Large text, icons, fills. Never small text. |
| `dune` | low | Borders and surfaces only, never text |

Secondary text is `ink` at 70% opacity minimum. Text on photos always sits on an `ink` overlay that meets 4.5:1.

### Semantic aliases (must resolve to tokens)

```css
:root {
  --background: var(--color-sand);
  --foreground: var(--color-ink);
  --card: var(--color-sand);
  --card-foreground: var(--color-ink);
  --popover: var(--color-sand);
  --popover-foreground: var(--color-ink);
  --primary: var(--color-clay-dark);
  --primary-foreground: var(--color-sand);
  --secondary: var(--color-lagoon);
  --secondary-foreground: var(--color-sand);
  --muted: var(--color-dune);
  --muted-foreground: color-mix(in srgb, var(--color-ink) 70%, transparent);
  --accent: var(--color-clay);
  --accent-foreground: var(--color-ink);
  --destructive: var(--color-clay-dark);
  --destructive-foreground: var(--color-sand);
  --border: var(--color-dune);
  --input: var(--color-dune);
  --ring: var(--color-lagoon);
}
```

Use opacity of `ink` or `sand` for subtle overlays. No separate gray, blue, purple or red palette. Errors use `clay-dark` plus an icon and message text, never color alone.

### Shape, spacing and elevation

- Radius: `4px` inputs and small controls, `12px` cards, full pill for buttons and badges, arch (`border-radius: 999px 999px 0 0`) for feature images only.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. No arbitrary values.
- Elevation: none by default. Separate with `dune` borders and whitespace. One soft shadow (`ink` at 8%, large blur) allowed only for popovers and the sticky booking bar.

## 3. Typography

- Headings: `Cormorant Garamond`, editorial serif, generous line height.
- Body: `Plus Jakarta Sans`, neutral sans, readable at mobile sizes.
- Labels: uppercase `Plus Jakarta Sans`, small, wide letter spacing (`0.14em`).
- Two heading weights maximum (500, 600). No decorative script fonts.
- Load only required weights and keep font-display stable to avoid layout shift.

| Role | Mobile | Desktop | Notes |
| --- | --- | --- | --- |
| Display (hero h1) | 40/44 | 72/76 | Serif, tight tracking |
| H2 | 32/38 | 48/54 | Serif |
| H3 | 24/30 | 30/36 | Serif |
| Body | 16/28 | 17/30 | Sans, 400 |
| Small | 14/22 | 14/22 | Sans, captions and meta |
| Label | 12/16 | 12/16 | Uppercase sans |

## 4. Layout

- Mobile-first; design 375px before desktop. Breakpoints: 768px, 1280px.
- Content column about 1200px max. Gutters 16 / 24 / 32px.
- Section rhythm: 64px mobile, 96px tablet, 128px desktop.
- Prefer asymmetric, photo-led layouts (text column offset against a large image). Do not center every section.
- Forms and booking flows are single column on mobile.
- Reading width for prose: 65ch maximum.

## 5. Bali Character

- Subtle arch-shaped image frames as a quiet architectural reference (max one arch per viewport).
- Thin palm or frangipani line accents, sparingly; decorative SVG only, never cultural clip art.
- Very light woven-texture dividers or surfaces at low contrast; texture never competes with copy or photos.
- Use real area names (Canggu, Uluwatu, etc.) where true for the villa.
- Avoid dancers, temple cliches, cartoon motifs and heavy ornament.

## 6. Photography Direction

- Golden-hour or soft morning light with warm grading, consistent across the site.
- Lead with real architecture, landscape, linen, breakfast, water, stone and texture details.
- Hero images need calm negative space for text; use an `ink` overlay only when contrast requires it.
- Explicit dimensions and meaningful alt text on every image; decorative accents use empty alt.
- Do not lazy-load the LCP hero image; lazy-load everything else.
- Do not invent property photos, views, amenities or location claims.

| Slot | Ratio | Notes |
| --- | --- | --- |
| Hero | 3:4 mobile, 16:9 desktop | Calm area for text |
| Unit card | 4:3 | Arch variant on Home feature only |
| Gallery grid | mixed 1:1, 4:5, 3:2 | Asymmetric, consistent grading |
| Detail strip | 1:1 | Textures, breakfast, linen |

## 7. CTA Hierarchy

1. Primary: "Book Direct", solid `clay-dark`, `sand` label, optional small incentive badge only when the offer is verified.
2. Secondary: "Ask via WhatsApp", outline `lagoon`.
3. Tertiary: "View on Booking.com", text link, opens in a new tab with `rel="noopener"`.
- One primary action per viewport section.
- Mobile sticky booking bar on villa and booking pages (price from, dates, primary button).
- CTA labels come from i18n; no hardcoded visible copy.

## 8. Component and Pattern Specs

Each spec is binding for slicing. Components receive data and emit events; they never calculate prices, resolve availability or touch data sources.

| Component | Spec |
| --- | --- |
| Button | Height 48px (44px min), pill, label sans 15/500. Variants `direct` (clay-dark fill), `whatsapp` (lagoon outline 1.5px), `external` (text link, underline on hover). Focus ring `lagoon` 2px with 2px offset. |
| Input / select | Height 48px, 4px radius, `dune` border, `lagoon` focus border, persistent visible label above, error text below with icon. |
| DateRangePicker | Range calendar; blocked dates struck through (not color only); min-night rule shown as helper text; today marked with a ring; fully keyboard operable. |
| GuestPicker | Stepper with 44px buttons, min/max from unit capacity. |
| UnitCard | Image 4:3, name serif H3, one-line facts (guests, bedrooms), "from IDR X / night" in body, no icon-in-circle rows. Whole card is one link. |
| ArchImage | Arch frame, `@nuxt/image`, explicit ratio, hover zoom max 1.03. |
| PriceBreakdown | Table-like rows: nightly lines (collapsible), fees, each tax with name, rate and amount, total emphasized. Placeholder tax rates visibly flagged in mock data. Same component in quote, checkout, status and email. |
| StickyBookingBar | Fixed bottom on mobile only, respects safe-area inset, hides on checkout. |
| GalleryGrid + Lightbox | Asymmetric grid; lightbox traps focus, closes on Esc, swipe on touch, shows counter and alt text. |
| FaqAccordion | Single column, 44px headers, one open at a time optional. |
| Header | Logo, nav, language and currency switchers, "Book Direct" CTA. Collapses to a full-height menu on mobile. |
| Footer | Contact, WhatsApp, Instagram, address, legal links. |
| Skeleton / Empty / Error | Required on every data-driven section; calm tone, one clear next action. |
## 9. Page Inventory

Scope is public pages first. Routes are locale-prefixed (`/en/...`, `/id/...`). Admin is listed for planning only and is out of scope until the public UI is approved.

### 9.1 Public pages (12)

| # | Route | Page | Mockup tier | Index |
| --- | --- | --- | --- | --- |
| 1 | `/` | Home | 1 | yes |
| 2 | `/villas` | Unit list | 2 | yes |
| 3 | `/villas/[slug]` | Unit detail (hub, most important page) | 1 | yes |
| 4 | `/gallery` | Gallery | 3 | yes |
| 5 | `/facilities` | Facilities and services | 3 | yes |
| 6 | `/location` | Location and area | 3 | yes |
| 7 | `/about` | About the villa | 3 | yes |
| 8 | `/contact` | Contact and booking request (path 2) | 2 | yes |
| 9 | `/faq` | FAQ and policies | 3 | yes |
| 10 | `/checkout` | Checkout (minimal chrome) | 2 | no |
| 11 | `/booking/[code]` | Booking status / confirmation | 2 | no |
| 12 | `/terms`, `/privacy` | Legal | 3 | yes |

Mockup tiers: **1** = fully designed mobile and desktop before any code; **2** = designed mobile and desktop, may reuse tier 1 patterns; **3** = built from section 8 patterns and approved on the first implementation.

Build order for the visual-first phase: Group A (Home, Unit detail), Group B (Unit list, Gallery, Facilities, Location), Group C (About, Contact, FAQ, legal, 404). Checkout and Booking status are designed in this phase but implemented later with the booking logic.

### 9.2 Supporting pages (not counted, no separate mockup)

- 404 and generic error page.
- Payment failed or expired.
- Dates no longer available (with alternative dates or units).
- Request sent confirmation.
- Booking lookup (`/booking/lookup`, find by code and email).

### 9.3 Optional (build only on request)

- Blog or journal (long-term SEO, needs regular content).
- Special offers and packages (honeymoon, long stay).

### 9.4 Variations by client

- Single unit: merge Unit list and Unit detail into one Villa page (about 10-11 public pages).
- Multiple units or villas: add a page per property and filters by area, capacity and price (15+ pages).
- Little content: Facilities, Location and About may be merged into one long page.

### 9.5 Booking paths and where they start

All three paths branch only from Unit detail. Date and guests live in the URL query.

| Path | Entry | Public pages involved | Ends at |
| --- | --- | --- | --- |
| 1. Direct online | "Book Direct" | Unit detail, Checkout, Xendit, Booking status | `/booking/[code]` |
| 2. WhatsApp / request | "Ask via WhatsApp" or form | Unit detail, Contact, request sent | Admin approval, then email |
| 3. Booking.com | "View on Booking.com" | Unit detail, external site | Calendar sync (iCal) |

### 9.6 Admin pages (later phase, English only, not indexed)

`/admin/login`, `/admin` (dashboard), `/admin/bookings`, `/admin/bookings/[id]`, `/admin/calendar`, `/admin/requests`, `/admin/villas`, `/admin/seasons`, `/admin/taxes`, `/admin/settings`. Visual direction: functional and clean, same tokens, no Bali decoration.

## 10. Page Blueprints (summary)

Full mockups live in `/design/`. These are the structural rules each mockup must follow.

- **Home**: full-bleed hero with search widget (dates, guests) overlapping the hero bottom edge; asymmetric highlights (no 3-card icon grid); short gallery; unit cards; review placeholders; closing CTA.
- **Unit detail (hub)**: gallery first, then title and facts, amenities, rules summary, availability calendar with live quote, booking buttons in the section's primary spot; sticky bar on mobile.
- **Unit list**: filters (dates, guests) on top, cards with total price when dates are set.
- **Gallery, Facilities, Location, About**: photo-led, one idea per section, real or marked placeholder content.
- **Contact / request**: single-column form, WhatsApp alternative beside it, success state replaces the form.
- **Checkout**: minimal chrome (logo and back link only), summary and PriceBreakdown beside the form on desktop, below on mobile.
- **Booking status**: status headline, summary, PriceBreakdown, arrival info; handles pending, failed and expired states.
- **FAQ, Terms, Privacy, 404**: prose at 65ch, accordion for FAQ.

## 11. Content and Mock Data Rules

- All visible strings come from i18n; `en` and `id` both complete before a page is approved.
- Mock content is realistic Bali villa copy but facts that are unknown are marked `[PLACEHOLDER]` in the mock file and rendered with a visible dev-only marker.
- No invented ratings, review counts, awards, prices presented as final, or testimonials. Review slots use a clearly labeled placeholder variant.
- Mock tax rates and fees are placeholders and must never appear without the placeholder flag in dev.
- Mock images: real photos when the client supplies them; until then neutral token-colored placeholders with an aspect-ratio box and label, never stock imagery of other properties.
- Mock repositories simulate 200-400ms latency so loading states are designed and tested.

## 12. Motion and Accessibility

Motion:
- Fade-in on scroll only, once per element, subtle and fast (200-300ms ease-out).
- Image hover zoom maximum 1.03. No bouncing, parallax or elaborate reveals.
- Respect `prefers-reduced-motion`; disable nonessential motion.

Accessibility:
- Touch targets at least 44px. Text contrast at least 4.5:1, large headings at least 3:1.
- Visible `lagoon` focus ring everywhere; never remove focus styles without replacement.
- Semantic landmarks, one `h1` per page, sequential headings, labels on all inputs, keyboard-operable dialogs, menus, calendar and lightbox.
- Localize dates (WITA), numbers, currency and alt text.
- State is never conveyed by color alone (blocked dates, errors, availability).

## 13. Design Review Gate

A page is done only when all are true:

- [ ] Approved mockup exists in `/design/` (mobile and desktop) and is listed here (tier 1 and 2 pages; tier 3 pages follow section 8 patterns).
- [ ] Implementation matches the mockup at 360, 768 and 1280px; no horizontal scroll.
- [ ] Uses only tokens from section 2 and components from section 8 / `/docs/COMPONENTS.md`; no near-duplicate components added.
- [ ] Loading, empty, error and no-availability states exist.
- [ ] `en` and `id` complete; no hardcoded strings.
- [ ] Contrast, focus, keyboard and reduced-motion checks pass.
- [ ] Anti-AI-slop checklist passes.
- [ ] Lighthouse mobile >= 90 on Home and Unit detail.

Approved screens (update as they are approved):

| Screen | Mobile | Desktop | Status |
| --- | --- | --- | --- |
| Style tile and moodboard | n/a | linked | Draft |
| Home | - | - | Pending |
| Unit detail | - | - | Pending |
| Unit list | - | - | Pending |
| Contact / request | - | - | Pending |
| Checkout | - | - | Pending |
| Booking status | - | - | Pending |

## 14. Anti-AI-Slop Checklist

Never ship:

- Purple or blue gradients.
- Emoji icons.
- Icon-in-circle three-card grids.
- Centered-everything layouts.
- Lorem ipsum.
- Invented statistics, ratings, review counts or testimonials.
- Glassmorphism.
- Untouched shadcn defaults.
- Generic copy such as "Experience paradise".

Prefer specific, verified, host-like copy. When facts are unknown, use neutral placeholder copy marked for replacement rather than inventing details.

## 15. Component Rule

- Restyle shadcn primitives through these tokens before use.
- Reuse existing `app/components/ui/` and `app/components/shared/` components before creating new ones; consult `/docs/COMPONENTS.md` first.
- Domain UI belongs in `app/features/<feature>/components/`.
- Components receive data and emit events; they do not calculate prices, resolve availability or access databases.