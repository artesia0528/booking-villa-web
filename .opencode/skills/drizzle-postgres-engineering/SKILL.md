---
name: drizzle-postgres-engineering
description: "Design and maintain PostgreSQL schemas, Drizzle ORM models, migrations, repositories, indexes, constraints, transactions, seeds and concurrency controls for the villa booking project. Use for every database or persistence change."
---

# Drizzle and PostgreSQL Engineering

## Documentation and inspection
- Check current official Drizzle ORM and PostgreSQL documentation before changing schema APIs, migration commands, operators, relations, or generated SQL.
- Inspect the installed Drizzle version, current schema, migration history, package scripts, and database extensions before editing.
- Do not hand-write Better Auth-generated tables; follow `better-auth-security` and the current Better Auth CLI/schema generation procedure.

## Schema principles
- Model domain constraints in PostgreSQL, not only in TypeScript validation.
- Use explicit foreign keys, `NOT NULL`, unique/check constraints, appropriate indexes, and deliberate delete/update behavior.
- Use PostgreSQL `DATE` for check-in/check-out; use `timestamptz` for actual instants such as created/updated/expiry/payment timestamps. Keep timezone semantics explicit.
- Store IDR amounts as integers; use a consistent integer type/range that safely fits expected totals. Do not use floating-point columns for money.
- Use `jsonb` only for structured snapshots/provider payloads where schema evolution is expected; retain query-critical values in typed columns.
- Avoid over-normalizing read models, but keep historical booking price snapshots immutable.

## Concurrency and booking integrity
- Use transactions for multi-step booking, approval, checkout, payment reconciliation, and cancellation operations.
- Prevent overlapping active stays at the database layer with `btree_gist` plus a GiST exclusion constraint on `(unit_id WITH =, daterange(check_in, check_out, '[)') WITH &&)` or the equivalent for the project's actual unit model.
- Use a custom SQL migration for unsupported ORM features. Review generated SQL and ensure extension setup, constraint ordering, and rollback strategy are understood.
- Define the partial constraint predicate using the booking lifecycle's exact inventory-blocking statuses. Keep it consistent with the booking service and tests.
- Handle expected unique/exclusion/foreign-key violations explicitly. Do not swallow all database errors or convert integrity failures into success.
- Use row locking/advisory locks only when justified; document lock scope and avoid deadlocks. Consider retry behavior for serialization/deadlock errors where appropriate.

## Migrations and seeds
- Migrations are append-only once shared/applied. Do not rewrite an existing migration to change deployed history.
- Test migrations from an empty database and, where practical, from the previous schema version.
- Seed scripts must be repeatable/idempotent and distinguish starter placeholders from verified business facts.
- Never seed real secrets, production guest data, fake testimonials, or invented business metrics.
- Document required PostgreSQL extensions and deployment prerequisites.

## Repository boundaries
- Repositories encapsulate persistence and query construction; services own business orchestration and transaction boundaries.
- Keep API handlers and Vue components away from direct database access.
- Use typed query results and explicit selection; avoid fetching sensitive columns unnecessarily.

## Completion gate
Run migrations against a disposable PostgreSQL database, execute relevant repository/integration tests, inspect resulting constraints/indexes, and report the exact commands. Do not claim concurrency safety based only on unit tests or an application-level availability query.
