---
name: nuxt-vue-engineering
description: "Build and maintain this project's Nuxt 4 and Vue 3 application, including pages, composables, Nitro handlers, SSR, routing, auto-imports, TypeScript and runtime configuration. Use whenever changing Nuxt, Vue, Nitro or application architecture."
---

# Nuxt 4 and Vue Engineering

## First steps
1. Read the relevant parts of `DESIGN.md`, the project prompt, `README.md`, and existing code before changing anything.
2. Before using or changing Nuxt 4, Vue, Nitro, Tailwind v4, shadcn-vue, `@nuxtjs/i18n`, `@nuxt/image`, or `@nuxt/fonts` APIs/configuration, consult the current official documentation. Do not infer APIs from memory or old Nuxt 3 examples.
3. Inspect installed package versions and the existing configuration. Do not upgrade packages as a side effect unless requested or required; explain the reason first.
4. Inspect existing components, composables, utilities, and feature public entry points before creating new ones.

## Architecture rules
- Use Nuxt 4 conventions and the existing `app/` and `server/` boundaries. Do not mix Nuxt 3 directory assumptions into this codebase.
- Use Vue 3 `<script setup lang="ts">`; keep TypeScript strict and do not use `any`.
- Keep pages thin: pages compose feature components and route-level metadata; business logic belongs in feature composables or server services.
- Keep Nitro API handlers thin. Parse/validate input, call a service, and map the response/error; do not put domain logic in handlers.
- Keep shared client/server schemas and types in `shared/` only when they are genuinely safe and useful on both sides. Never expose server secrets or privileged data through shared modules.
- Follow feature public APIs. A feature must not import another feature's private internals; use that feature's `index.ts` exports.
- Follow the project's 150-line file and 30-line function targets. Split by responsibility rather than compressing code unnaturally.
- Use composables for reusable reactive UI behavior, services for domain orchestration, repositories for persistence, and pure functions for deterministic calculations.

## Nuxt-specific checks
- Verify auto-import directories and component directories against current Nuxt 4 documentation and the actual project config.
- Consider SSR, hydration, request isolation, and server/client execution boundaries. Never access browser-only globals during server rendering.
- Avoid leaking request-specific state through module-level mutable variables on the server.
- Use `useRuntimeConfig()` correctly; private secrets stay outside `runtimeConfig.public`.
- For authenticated data, ensure server-side authorization; client route middleware is UX, not a security boundary.
- Ensure API responses have explicit, stable shapes and are validated where required by the project conventions.
- For date, money, and locale behavior, use the dedicated project skills rather than adding ad-hoc logic.

## Quality gate
- Run the narrowest relevant tests first, then lint, formatting, and `vue-tsc`/type checks available in the project.
- Review the diff for duplicate abstractions, accidental public exposure, runtime config leaks, hydration issues, and regressions.
- Summarize changed files, behavior, checks run, unresolved issues, and assumptions. Respect the user's phase-by-phase workflow and stop for `continue` after each phase.
