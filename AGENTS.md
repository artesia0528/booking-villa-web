# AGENTS.md

## Project
- Nuxt 4 / Vue 3 single-package app; use npm (`package-lock.json` v3). README's pnpm/yarn/bun commands are generic starter text.
- App source root is `app/`; `public/` is static. `.nuxt/` is generated/ignored but required by lint and TS configs—do not edit it.

## Commands
- Install: `npm ci` (runs `postinstall` → `nuxt prepare`, which regenerates `.nuxt/`).
- Dev: `npm run dev` (http://localhost:3000). Build/preview/static: `npm run build`, `npm run preview`, `npm run generate`.
- Lint: `npx eslint .` (no `lint` script); `eslint.config.mjs` imports generated `.nuxt/eslint.config.mjs`, so install/prepare first.
- No `test` or `typecheck` script and no CI config. `npx nuxi typecheck` needs an uninstalled checker (`typescript` + `vue-tsc`), so don't assume it runs.

## Config quirks
- Root `tsconfig.json` only references generated `.nuxt/tsconfig.*.json`; change TS/Nuxt behavior in `nuxt.config.ts`.
