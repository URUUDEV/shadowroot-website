# Project status — version 3.3

Updated 9 December 2026. The public website adapter is implemented for the owner-provided Shadowroot OS intake contract. Published to https://shadowroot-website.vercel.app on 9 December 2026. Vercel reports production READY with 23 static pages and two Node API functions. No real OS credentials have been set.

## Implemented

The preserved seven-stage form supports general enquiries, security assessments, incident-response enquiries and partnerships, plus Academy interest as a general enquiry. Contact permission is required before online sending. The form uses only same-origin POST /api/submissions, with accessible loading, safe field messages, error and receipt states.

Server-side Zod validation, silent honeypot handling, same-origin checks, bounded request/receipt bodies, timed tokens, five attempts per IP per ten minutes, optional trusted-proxy parsing and safe structured logs guard the route. Node generates UUID v4 idempotency keys and UTC submittedAt values, signs the exact JSON with whole-second timestamps and v1= HMAC-SHA256, and uses an AbortController with a 10,000ms timeout. The target is /api/v1/intake/website-submissions. No direct database access, Supabase service role or client-exposed configuration was introduced. No tenantId is accepted or sent.

Confirmed 201 responses show the actual SUB- reference. Duplicate 200 responses succeed without inventing a missing reference. A signed HttpOnly cookie supports unchanged-brief retries after an upstream failure; it is cleared after success. Generic errors preserve the current draft and manual contact alternatives. Written answers are not saved in browser storage.

## Validation

The new test suite covers field/schema boundaries, exact signature/body/header behavior, honeypot, 201/200 receipts, 400/401/429/5xx and network/timeout handling, safe logging, server-created IDs, rate limiting, authenticated retries and origin/token rejection. Current browser results are in submission-contract-verification.json with desktop/mobile screenshots. The receiver used for that browser test is a controlled HTTP test implementation of the supplied contract, not a live OS instance.

Typecheck covers the private server pipeline and Node HTTP entrypoint. Lint covers server and browser source. The production build generates all 23 pages and only public assets. Existing v3 visual evidence and v3.1 database/inbox reports remain historical. This release modifies only the website and supersedes the v3.1 website adapter; no OS source or database changes are included.

## Visual and publication boundaries

The graphite/cyan concept, official logo, supplied product visuals, Professional/Explorer modes, local exploration features and original assets remain. Virtual Ink remains in development. Approved engagements remain names-only, Academy remains a proposed programme, and security enquiries authorize no testing or promised incident-response service.

## Activation

Follow docs/INTEGRATION.md and docs/DEPLOYMENT.md. Configure the private SITE_ORIGIN, SHADOWROOT_OS_BASE_URL and matching SHADOWROOT_WEBSITE_INTAKE_SECRET on the website server. Confirm the intended OS instance implements the provided endpoint, then verify a controlled real receipt and internal record before public launch. Supply server/edge rate limiting appropriate to the hosting layout and confirm record handling/retention with the OS operator. Automatic email, WhatsApp automation, payment, enrolment and AI execution are not added by this adapter.

## Production deployment — 9 December 2026

Project: shadowrootsec-5679/shadowroot-website. Runtime pinned to Node 24.x. Production SITE_ORIGIN and SITE_URL are set to the Vercel domain. The two real OS intake settings remain unset, so online submissions fail closed while WhatsApp/email remain available. Vercel cloud build and READY state are verified. Public HTTP/browser verification timed out from this environment and remains inconclusive. See vercel-deployment.json.

## Production-readiness phase — version 3.3

Added early, safe sending-status guidance; explicit direct-contact fallback; rechecking without losing answers; file/no-JavaScript handling; and a private boolean-only configuration checker. Online delivery remains unconfigured. The exact receiver route was not found in the supplied OS project; no OS credentials or deployment were created.

GitHub Actions and Vercel now use verify:release to gate releases. The full local gate passed with 22 tests and 23 pages. Both the configured contract regression and unavailable/offline manual-flow browser suite passed nine groups each. See docs/PRODUCTION-READINESS.md and readiness-flow-verification.json. The earlier Vercel deployment record describes version 3.2; current CI/deployment state is verified separately when this change is pushed.
