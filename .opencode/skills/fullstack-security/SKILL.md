---
name: fullstack-security
description: "Review and implement security across the Nuxt/Nitro villa booking application, including API validation, authorization, sessions, secrets, personal data, rate limits, uploads, webhooks and abuse prevention. Use for every security-sensitive change and final security audit."
---

# Fullstack Security

## Required approach
- Treat all client input, query parameters, headers, cookies, uploaded files, iCal feeds, webhook payloads, and third-party responses as untrusted.
- Read current official documentation for the exact library/provider version before implementing security-sensitive APIs. Consult OWASP guidance for general controls.
- Identify the assets, trust boundaries, attacker-controlled fields, and authorization decision before coding.

## Server-side controls
- Validate API inputs and outputs with the project's shared Zod schemas where applicable. Validate again at trust boundaries; client validation is not sufficient.
- Enforce authorization inside every protected server endpoint/service. Never rely solely on page middleware or hidden UI controls.
- Prevent IDOR: verify that the authenticated user is allowed to access the requested booking, villa, payment, photo, or admin resource.
- Use least privilege for admin/staff. Staff must not modify pricing, tax rules, or seasons. Keep the permission matrix explicit and tested.
- Apply rate limits to login, password-related operations, public booking/quote endpoints, WhatsApp request forms, and expensive public APIs. Use a shared/distributed limiter where multiple instances require it.
- Keep secrets in server-only runtime config or environment variables. Never put secrets in `public`, client bundles, logs, error messages, source maps, or sample data.
- Use secure cookie settings and trusted-origin checks based on current Better Auth guidance. Avoid weakening `httpOnly`, `secure`, or `sameSite` without a documented reason.
- Protect against CSRF where the chosen cookie/authentication flow requires it. Validate origins for state-changing browser requests.

## Payment and webhook safety
- Follow `xendit-payment-integration`. Verify the exact signature/token requirements for the selected Xendit product and API version; do not assume every webhook type uses the same mechanism.
- Compare secrets in constant time when applicable. Reject invalid requests before any state change.
- Make webhook processing idempotent and durable. Re-fetch payment state from the provider where required; never trust a browser redirect as proof of payment.
- Prevent replay and duplicate processing with database constraints/unique event identifiers and transactional state transitions.

## Data and uploads
- Minimize guest personal data; do not log full phone numbers, emails, payment details, session tokens, or secrets unnecessarily.
- Store only the data needed for booking operations and define retention/deletion behavior where appropriate.
- Validate photo upload size, content type, extension, and actual file signature. Generate safe object names; never trust user-provided paths.
- Treat imported iCal/remote URLs as SSRF risks: restrict schemes, validate resolved addresses, block private/link-local/metadata IP ranges, control redirects, timeouts, response size, and content type. Do not fetch arbitrary URLs from an untrusted request.
- Escape or sanitize user-generated content at the appropriate rendering boundary. Avoid raw HTML unless explicitly sanitized.

## Output
For each security-sensitive change, state the threat addressed, the server-side enforcement point, and tests added. Flag any control that is only advisory or unavailable in the current deployment.
