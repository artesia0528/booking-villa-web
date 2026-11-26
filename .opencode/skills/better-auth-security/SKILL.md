---
name: better-auth-security
description: "Configure, integrate and secure Better Auth with Nuxt 4, Nitro and Drizzle for the villa admin area, including email/password login, sessions, admin plugin, roles, server guards and account provisioning. Use whenever changing authentication or access control."
---

# Better Auth Integration and Security

## Before implementation
- Read the current official Better Auth documentation for the installed version, specifically Nuxt/H3 integration, Drizzle adapter, admin plugin, session handling, trusted origins, rate limiting, and CLI schema generation.
- Check package versions and follow the exact adapter/handler signature in current docs. Do not copy old examples or invent a Nuxt catch-all route handler.
- Generate/update auth schema using the Better Auth CLI as required by current docs. Do not manually invent or edit generated auth tables unless the documented workflow explicitly requires it.

## Project-specific contract
- Maintain one `betterAuth()` instance in `server/features/auth/auth.ts`.
- Use the Drizzle PostgreSQL adapter and the documented provider value/configuration for the installed version.
- Email/password sign-up is disabled for the public. Admin/staff accounts are provisioned by an admin or documented initial-admin seed/bootstrap procedure; do not expose public registration.
- Enable the admin plugin and define only the roles/permissions required by the project: `admin` and `staff`.
- Use `requireSession(event)` and `requireRole(event, role)` from `server/features/auth/guards.ts` (or the established equivalent) in protected Nitro routes.
- Client `useAuth` and route middleware provide UI state/redirects only. They are not authorization controls.
- Every `/api/admin/*` endpoint must enforce its server-side role requirement. Staff cannot edit villa rates, taxes, or seasons.
- Guests use guest checkout and do not need Better Auth accounts. Keep optional booking `userId` support only as the schema requires.

## Security requirements
- Configure trusted origins from environment/configuration and verify production origins exactly.
- Keep `BETTER_AUTH_SECRET` and auth URLs server-only. Use secure cookie settings in production and correct local-development behavior.
- Protect sign-in with rate limits; avoid leaking whether an email exists through error differences where practical.
- Validate all admin input and prevent privilege escalation. A normal admin/staff user must not self-assign a higher role unless the permission policy explicitly allows it.
- Check session invalidation, expiry, logout, CSRF/origin behavior, and unauthorized API responses.
- Never serialize session tokens or secrets into page payloads or logs.

## Implementation workflow
1. Read current docs and generated schema requirements.
2. Configure the single auth instance and Nitro catch-all handler using the documented adapter.
3. Generate schema, inspect migration diff, migrate, and seed/bootstrap the first administrator safely.
4. Implement typed client composable and protected-route UX.
5. Implement server guards and apply them to each protected endpoint.
6. Test admin/staff permission matrix and unauthenticated direct API calls.

Document bootstrap credentials securely; never commit a real initial password or secret.
