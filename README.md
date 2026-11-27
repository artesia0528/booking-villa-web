# Villa Booking Web

Direct-booking site for a Bali beachfront villa.

## Setup

Use npm; `package-lock.json` is the source of truth.

```bash
npm ci
cp .env.example .env
```

Fill in `.env`, then start the dev server:

```bash
npm run dev
```

The app runs at `http://localhost:3000`.

## Database

Local setup, migrations, seed data, admin bootstrap, and booking invariants are documented in [`docs/DATABASE.md`](docs/DATABASE.md). Pricing rules are in [`docs/PRICING.md`](docs/PRICING.md).

```bash
npm run db:migrate
npm run db:seed
```

## Check

```bash
npm exec --offline -- eslint .
CI=1 npm exec --offline -- nuxi typecheck
npm run test
npm run build
```

## Production

```bash
npm run build
npm run preview
```

Nitro tasks are registered in `nuxt.config.ts`. `ops:sweep` reconciles payments and expires stale holds every five minutes on supported presets; unsupported presets must call it from an authenticated external cron. Tasks are idempotent and serialized by a Postgres advisory lock.
