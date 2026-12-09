# Submission pipeline verification — 3.2.0

Date: 8 December 2026.

- npm run typecheck: passed (Node HTTP entrypoint and private pipeline).
- npm run lint: passed (server, browser and generator source).
- npm test: 18 tests passed.
- npm run build: passed; generated 23 pages.
- npm run check: passed; 1,424 local references, required headings/IDs, all enquiry stages, shared categories and content boundaries.
- Browser contract verification: 9 check groups passed, with all four enquiry types, desktop/mobile layouts, live-region/loading states, signed exact bytes, server UUIDs, source/UTM mapping, generic failures, unchanged-payload retry/200 duplicate, public source/secret isolation and zero browser/CSP errors. The controlled receiver held five synthetic records from six signed requests, proving that the failed acknowledgement retry reused the same key.

The unit/route suite verifies Zod boundaries and unknown-field rejection, required contact permission, the silent honeypot, HMAC prefix/hex/UTF-8 secret and exact body, whole Unix seconds, matching header/body UUID, 201 and duplicate 200 mapping, upstream 400/401/429/500/503, malformed/oversized receipts, network failure and AbortController at exactly 10,000ms. It also tests safe logs, five attempts/ten-minute rate limiting, forged forwarded-header resistance, authenticated retry keys, invalid/expired tokens and origin rejection.

Evidence: submission-contract-verification.json, submission-contract-desktop.png and submission-contract-mobile.png.

The receiver for browser tests was a controlled HTTP implementation of the supplied OS contract. No live OS request, real secret, database client, service-role access, tenant selection, outbound contact message or public deployment was used. Configure the real server values from .env.example and confirm a controlled live OS receipt/internal record before public activation. See INTEGRATION.md.
