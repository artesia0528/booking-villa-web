---
name: villa-design-system
description: "Apply and audit the villa brand's Coastal Tropical Luxury design system, design tokens, anti-AI-slop rules, responsive layout, photography direction, booking hierarchy and motion constraints. Use for every UI design or visual implementation phase."
---

# Villa Design System

## Source of truth
- `DESIGN.md` is authoritative. Read it before making UI decisions and inspect actual CSS variables/Tailwind theme mappings before styling.
- If `DESIGN.md` is missing or incomplete, do not invent an unrelated visual system. Draft or update it in the relevant phase and state assumptions.
- Use the separate `frontend-design` skill for visual exploration and critique when available; this skill enforces the project's specific brand constraints.

## Project visual direction
- Coastal tropical luxury: warm, calm, boutique-resort, photo-led, generous whitespace, mobile-first.
- Preserve the exact project palette and typography from DESIGN.md. Accent clay is primarily decorative; primary buttons use the specified contrast-safe clay-dark.
- Use subtle Bali character only: arch-shaped image frames, restrained palm/frangipani line accents, and very light woven-texture dividers. Avoid visual clichés and overuse of cultural motifs.
- Photography should have consistent warm grading, golden-hour light, detail imagery, and hero compositions with a calm area for text. Apply overlay only as needed for readable contrast.
- Booking hierarchy: primary direct booking CTA, secondary WhatsApp enquiry, tertiary external OTA link. Preserve the mobile sticky booking action.

## Anti-AI-slop hard constraints
- No purple/blue gradient washes, emoji icons, glassmorphism, generic centered-everything layouts, or untouched default shadcn appearance.
- No generic “paradise” copy, lorem ipsum, invented stats, invented testimonials, fake ratings, or fake availability. Use clearly labeled placeholders until verified content exists.
- No repetitive icon-in-circle three-card feature grids.
- Motion is limited to subtle scroll fade and hover zoom unless DESIGN.md is deliberately revised. Respect reduced-motion preferences.
- Maintain at least 4.5:1 text contrast and touch targets of at least 44px.

## UI implementation workflow
1. Identify page goal, audience, primary action, content priority, and device context.
2. Inspect existing components and `docs/COMPONENTS.md` using `component-design-system`.
3. Define the page composition before coding; do not default to a generic SaaS hero/features/pricing template.
4. Reuse design tokens and existing primitives; add only necessary components.
5. Check desktop, tablet, and mobile widths, including long translated text and real content lengths.
6. Check hover, focus, active, disabled, loading, error, and reduced-motion states.
7. Compare the implementation against DESIGN.md and record any intentional deviations.

## Final visual review
Ask: Does this feel like a distinctive Bali boutique villa brand? Is the booking path obvious? Are photos doing meaningful work? Is the layout balanced rather than uniformly centered? Are color, type, spacing, contrast, touch targets, and motion compliant? Fix mismatches before completing the phase.
