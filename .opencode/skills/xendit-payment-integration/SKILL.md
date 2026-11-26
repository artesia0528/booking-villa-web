---
name: xendit-payment-integration
description: "Integrate Xendit hosted checkout and payment lifecycle behind the project's provider interface, including payment creation, callback verification, status reconciliation, idempotency, expiry, refunds and tests. Use for any payment or webhook change."
---

# Xendit Payment Integration

## Documentation-first rule
- Before writing code, inspect the installed SDK/version and consult current official Xendit API documentation for the exact product selected (for example Invoice, Payment Link, or Payment Request). Compare current hosted-checkout options; do not use deprecated endpoints or assume an older endpoint is still recommended.
- Check current SDK documentation or use plain `fetch` only when it provides clearer value and the request/signature behavior is verified. Keep provider-specific code in `server/providers/payment/xendit.ts` only.
- Verify current API fields, auth scheme, API version, status names, webhook headers, callback payload, expiry behavior, redirect semantics, and refund support against official docs. Never generalize webhook authentication from one Xendit product to another.

## Provider boundary
Expose the domain interface required by the project: `createPayment`, `handleWebhook`, `getStatus`, and `expirePayment` (and a refund operation if needed). Services depend on this interface, not Xendit SDK types.
- Keep Xendit request/response models inside the adapter. Map provider statuses to a small internal enum.
- Keep API keys and webhook secrets in server-only runtime config. Never expose them through `public`, browser code, logs, or error payloads.
- Use hosted checkout so card data does not pass through the application server.

## Payment creation invariants
- A direct booking must first have a valid persisted hold and a stored server-calculated price snapshot.
- Payment reference is the booking identifier or a unique reference derived from it. The amount is the integer IDR grand total from the database snapshot; never trust client-submitted amount/currency.
- Use configured locale-specific success/failure redirect URLs and provider expiry aligned with the hold duration, subject to the selected product's documented behavior.
- Persist provider reference, integer amount, currency, status, and timestamps. Store raw provider payloads only when necessary and protect/redact sensitive data.

## Webhook processing
- Verify the exact callback authentication method and header/token/signature required by the selected Xendit API product and current docs. Use constant-time comparison for shared-secret token equality where applicable.
- Reject invalid callbacks before changing data. Do not parse/act on untrusted payloads as proof of payment.
- Make event handling idempotent using durable unique provider event/reference keys and transactions. Handle duplicate and out-of-order events safely.
- Re-fetch payment status from Xendit where the product's documented flow and the project requirements call for reconciliation. Verify booking reference, amount, currency, and expected payment identity.
- Only verified `PAID`/successful state can confirm a booking. Expired/failed states release holds according to the domain state machine. Do not allow a late failure event to downgrade a confirmed booking.
- Return quickly to the provider; decouple email delivery from the webhook request using the project's supported job mechanism.
- Browser success redirects display status read from the database; they never mark a booking as paid.

## Refunds and failure handling
- Refund/cancel behavior must respect villa cancellation policy and provider capabilities. Persist provider results and make admin actions idempotent.
- Log correlation IDs and safe status metadata; never log API secrets, full callback tokens, or cardholder data.

## Tests
Test valid/invalid auth, duplicate callbacks, replay/out-of-order events, mismatched amount/reference/currency, provider timeout, status reconciliation, expiry, failed/late payment, refund failures, and mocked-provider integration. Keep credentials in `.env.example` as empty placeholders only.
