---
name: nuxt-seo-i18n-performance
description: "Implement and audit technical SEO, localized Nuxt routes, translated metadata, structured data, sitemap, image performance, accessibility and Core Web Vitals for the villa direct-booking website. Use for public pages and launch readiness."
---

# Nuxt SEO, i18n, and Performance

## Documentation first
- Read current official Nuxt and `@nuxtjs/i18n` docs for the installed version before changing route strategies, SEO composables, sitemap behavior, locale routing, or module configuration.
- Verify current official structured-data and search-engine guidance before implementing schema properties. Do not fabricate business facts, ratings, addresses, amenities, or opening dates.

## Internationalization
- Support the configured `en` and `id` locales and locale-prefixed routes as specified by the project.
- Keep user-facing strings in locale dictionaries. Do not hardcode visible UI copy in components.
- Localize page titles, descriptions, open-graph metadata, dates, numbers, and currency formatting.
- Keep villa content localized in the database with explicit fallback behavior. Never silently show the wrong locale without a defined fallback.
- Generate correct canonical and hreflang relationships; avoid duplicate locale URLs or self-referential mistakes.

## SEO
- Set unique title/description per indexable villa and public content page. Use canonical URLs and appropriate robots directives.
- Generate sitemap entries only for real, public, canonical pages. Exclude admin, checkout-private, tokenized, and non-indexable routes.
- Add JSON-LD `LodgingBusiness`/appropriate lodging entities using verified business details only. Do not invent ratings, review counts, prices, or testimonials.
- Add Open Graph/Twitter metadata and meaningful image alt text. Ensure translated metadata matches page locale.
- Check crawlability and rendered HTML for SSR pages; do not rely on client-only injection for critical metadata.

## Performance and accessibility
- Use `@nuxt/image` and responsive image sizes; choose appropriately compressed formats and dimensions. Do not lazy-load the critical LCP hero image if it needs priority loading.
- Use `@nuxt/fonts` according to current documentation and avoid unnecessary font weights/styles.
- Keep motion subtle and respect reduced-motion preferences. Maintain keyboard access, visible focus, semantic landmarks, labels, and at least 44px touch targets per DESIGN.md.
- Avoid layout shift from missing image dimensions, late font swaps, and unstable content.
- Measure rather than guess. Run Lighthouse or equivalent audits on representative mobile and desktop routes; aim for the prompt's Lighthouse >= 90 target while reporting categories and test conditions.

## Completion gate
Check public home, villa detail, gallery, FAQ, checkout, and localized routes. Verify metadata in rendered output, structured data validity, sitemap/robots behavior, image loading, keyboard use, contrast, and mobile performance.
