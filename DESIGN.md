# DESIGN.md

Phase 0 design source of truth for the villa direct-booking site. Later phases must conform to this file. Brand changes require updating this document first.

## Brand Principles

- Coastal tropical luxury: warm, calm, boutique, photo-led, generous whitespace, mobile-first.
- Feel like a private villa host, not an OTA marketplace or generic resort template.
- Show the real place, real textures, and verified details before making claims.
- Use quiet confidence; never hype, fabricated urgency, or invented social proof.

## Design Tokens

These are the only brand colors. Do not introduce new hues without updating this file.

| Token | Value | Use |
| --- | --- | --- |
| `sand` | `#FAF6EF` | Primary background, warm surfaces |
| `ink` | `#2B2622` | Body text, dark overlays |
| `clay` | `#C2673F` | Accents, hover states, emphasis |
| `clay-dark` | `#A8552F` | Primary CTA, focus emphasis |
| `lagoon` | `#2F6F73` | Secondary actions, links, calm accents |
| `palm` | `#6B7F5E` | Nature-adjacent confirmation states |
| `dune` | `#E8DFD0` | Dividers, muted surfaces, borders |

Semantic aliases must resolve to these tokens:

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
  --muted-foreground: var(--color-ink);
  --accent: var(--color-clay);
  --accent-foreground: var(--color-sand);
  --destructive: var(--color-clay-dark);
  --destructive-foreground: var(--color-sand);
  --border: var(--color-dune);
  --input: var(--color-dune);
  --ring: var(--color-lagoon);
}
```

Use opacity of `ink` or `sand` for subtle overlays. Do not add a separate gray, blue, purple, or red palette.

## Typography

- Headings: `Cormorant Garamond`, editorial serif, generous line height.
- Body: `Plus Jakarta Sans`, neutral sans, readable at mobile sizes.
- Labels: uppercase `Plus Jakarta Sans`, small size, wide letter spacing.
- Use two heading weights maximum. Do not use decorative script fonts.
- Load only required weights/styles and keep font-display behavior stable to avoid layout shift.

## Layout

- Mobile-first; design for `375px` before desktop.
- Content column: approximately `1200px` max width.
- Gutters: `16px` mobile, `24px` tablet, `32px` desktop.
- Vertical rhythm: `64px` mobile sections, `96px` tablet, `128px` desktop.
- Prefer asymmetric, photo-led layouts. Do not center every section.
- Keep forms and booking flows single-column on mobile.

## Bali Character

- Use subtle arch-shaped image frames as a quiet architectural reference.
- Use thin palm/frangipani line accents sparingly; decorative SVG only, never cultural clip art.
- Use very light woven-texture dividers or surfaces with low contrast; texture must never compete with copy or photos.
- Avoid dancers, temple clichés, cartoon motifs, and heavy ornament.

## Photography Direction

- Use golden-hour or soft morning light with warm grading.
- Lead with real architecture, landscape, linen, breakfast, water, stone, and texture detail shots.
- Hero images need calm negative space for text; use an `ink` overlay only when contrast requires it.
- Give every image explicit dimensions and meaningful alt text; decorative accents use empty alt.
- Do not lazy-load the critical LCP hero image.
- Do not invent property photos, views, amenities, or location claims.

## CTA Hierarchy

1. Primary: `"Book Direct"` solid `clay-dark` with a small incentive badge when the offer is verified.
2. Secondary: `"Ask via WhatsApp"` outline `lagoon`.
3. Tertiary: `"View on Booking.com"` text link.
- Keep one primary action per viewport section.
- Add a mobile sticky booking bar on public villa and booking pages.
- CTA labels must be translated through i18n; do not hardcode visible copy.

## Motion

- Fade-in on scroll only, once per element, subtle and fast.
- Image hover zoom maximum `1.03`.
- Use short ease-out transitions; no bouncing, parallax, or elaborate reveals.
- Respect `prefers-reduced-motion`; disable nonessential motion.

## Accessibility

- Touch targets at least `44px`.
- Text contrast at least `4.5:1`; large headings at least `3:1`.
- Visible focus ring using `lagoon`; never remove focus styles without replacement.
- Use semantic landmarks, one `h1` per page, sequential headings, labels for all inputs, and keyboard-operable dialogs/menus.
- Localize dates, numbers, currency, and alt text.

## Anti-AI-Slop Checklist

Never ship:

- Purple or blue gradients.
- Emoji icons.
- Icon-in-circle three-card grids.
- Centered-everything layouts.
- Lorem ipsum.
- Invented statistics, ratings, review counts, or testimonials.
- Glassmorphism.
- Untouched shadcn defaults.
- Generic copy such as `"Experience paradise"`.

Prefer specific, verified, host-like copy. When facts are unknown, use neutral placeholder copy marked for replacement rather than inventing details.

## Component Rule

- Restyle shadcn primitives through these tokens before use.
- Reuse existing `app/components/ui/` and `app/components/shared/` components before creating new ones.
- Domain UI belongs in the relevant `app/features/<feature>/components/` folder.
- Components receive data and emit events; they do not calculate prices, resolve availability, or access databases.
