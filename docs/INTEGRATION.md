# Public website → Shadowroot OS intake

Contract introduced in version 3.3; website version 3.8 updates the submission presentation and typography. Live API delivery was verified on 15 December 2026 with version 3.7. The owner-provided OS contract remains unchanged; the website has no direct database access.

Version 3.8 explicitly labels the online option **Submit to Shadowroot OS**, explains the private team-review workspace, and links to the shared form from the contact page. Loading, validation, receipt and retry states use the same contract. Offline/unknown availability still preserves manual contact; a status check is not an upstream health guarantee.

## Current activation evidence

One clearly labelled synthetic general enquiry submitted through the public website's status, timed token and POST flow returned HTTP 201 with reference `SUB-610907BA-1FCB-4DA0-904B-D0995C2A644B`. Website commit `1d469e12e6c5a909a56cebba92db0feb613735e6` and OS commit `10b90539999581917c97cccf145f2dfdf949b829` were Ready. The check ran from a temporary Vercel Sandbox because this workstation's network still times out on `*.vercel.app`; the sandbox was stopped and deleted. No secrets or protection bypass were needed by the probe. An unsigned OS POST returned 401 and the operator dashboard redirected to login.

This confirms live website-to-OS API acceptance. On 15 December 2026 the owner replied "confirmed successfully" after the request to locate this reference in the OS inbox, closing the intake verification task. Codex did not independently inspect the authenticated dashboard. Triage ownership, test-record archiving, live duplicate replay, notifications and other-category live submissions were not separately confirmed.

## Request path and isolation

Browser forms use only the website origin: POST /api/submissions. The three-stage form is shared across the website and supports GENERAL_INQUIRY, SECURITY_ASSESSMENT, INCIDENT_RESPONSE and PARTNERSHIP. Academy interest remains a general enquiry with its programme context in the subject/message. Styling, Professional/Explorer modes and manual WhatsApp/email alternatives are preserved.

The private Node handler validates with Zod, checks same origin, JSON/body bounds, permission to contact, a hidden honeypot, a timed signed form token and IP rate limits. It then POSTs only to the configured SHADOWROOT_OS_BASE_URL + /api/v1/intake/website-submissions. The website has no PostgreSQL, Drizzle, Supabase or service-role dependency or access path. Shadowroot OS alone selects the internal tenant; tenantId is rejected in incoming form objects and never forwarded.

## Configure the website server

Install pinned dependencies with npm ci. Copy .env.example to a private .env and set:

- SITE_ORIGIN: the exact public website origin, without a trailing slash.
- SHADOWROOT_OS_BASE_URL: the OS origin, without a trailing slash or path.
- SHADOWROOT_WEBSITE_INTAKE_SECRET: the shared secret as 64 hexadecimal characters. It is used as the configured string by createHmac, not decoded to bytes.

For initial provisioning or an intentional rotation, generate a fresh random 32-byte secret in your private configuration workflow and supply its hex representation to both servers. The existing live shared key does not need regeneration for this check. Never add a NEXT_PUBLIC_ prefix, commit a real .env, copy secrets into HTML or serve the source directory as static files. The example is deliberately a non-working placeholder. HTTP is accepted only for localhost/loopback development; hosted origins require HTTPS. Use Node 24, matching package.json.

Antigravity has deployed the OS and implemented the exact target contract. The legacy version 3.1 /api/integrations/website/enquiries receiver and old OS integration bundle are historical artifacts, not the active integration. OS implementation, tenant configuration and deployment remain under Antigravity's ownership.

## Exact upstream payload and signature

Payload keys: idempotencyKey, submissionType, fullName, email, optional company/phone, subject, message, sourcePath, optional utm (source/medium/campaign), submittedAt. The server generates UUID v4 idempotencyKey and ISO UTC submittedAt. The browser cannot supply these fields. Only validated request fields are forwarded; consent, honeypot and form token remain website-only.

The helper signShadowrootIntakePayload(rawBody, secret, timestampSeconds) returns v1= followed by lowercase HMAC-SHA256 hex over timestampSeconds + '.' + rawBody. The request is serialized once. That exact string is both signed and used as fetch body. X-Shadowroot-Timestamp is whole Unix seconds, and X-Shadowroot-Idempotency-Key matches the JSON UUID. Content-Type is application/json. An AbortController aborts after 10,000ms; redirects are rejected.

## Receipts, retries and clean failures

A valid upstream 201 with received=true, submissionId UUID and SUB- reference becomes browser HTTP 201 with {ok:true,reference}. A valid upstream 200 duplicate is accepted even if no reference is included. In that case the interface labels its actual submissionId as a confirmation ID rather than inventing a reference.

The server sets an essential HttpOnly, SameSite=Strict retry cookie, Secure over HTTPS, scoped to /api/submissions. It contains a server-generated key, timestamp and keyed fingerprint, never raw answers. For up to 24 hours it authenticates a retry of the same normalized enquiry, preserving the same UUID and original submittedAt. Changed content gets a fresh server UUID. The cookie is cleared after success. A completely lost first website response may also lose the cookie; there is no persistent website outbox or guarantee across that case. Written answers remain only in the current page until sent, and are lost on reload.

Upstream 400/401/429/5xx, network failures and invalid receipts return the fixed visitor error: Unable to submit right now. Please try again shortly. Upstream errors map to website 503; timeouts map to 504. No upstream response body, exception text, URL or stack is returned or logged. Structured logs contain only a fixed event/reason, a fresh correlation UUID and optional HTTP status. Browser field-validation errors contain fixed safe messages, never echoed input.

A filled honeypot is silently acknowledged with HTTP 200 and {ok:true}; it is never forwarded or logged.

## Limits and deployment

At most five non-honeypot POST attempts per ten minutes per resolved IP are accepted per Node process. Token requests have a separate 30/ten-minute limit. Buckets are bounded to 5,000 active IPs; form bodies to 32 KiB and receipts to 8 KiB. Incoming connections have request/header timeouts. UTM values are optional and capped at 200 characters each; sourcePath excludes query strings and must be a relative path, up to 200 characters.

By default, forwarded IP headers are ignored. Behind a controlled reverse proxy, configure TRUSTED_PROXY_IPS with its exact socket IPs. The proxy must set/append X-Forwarded-For correctly; the handler walks the chain from the actual peer and stops at the first untrusted hop. Add a shared edge rate limit when deploying multiple instances. Without the allowlist, visitors behind one proxy share its socket-IP limit.

Run this Node server behind the host’s HTTPS proxy. Static dist/ alone cannot host the API. Publish only dist/ to a separate static host and route same-origin /api/submissions and /api/submissions/token to the Node service if using split hosting. Keep .env, server/, node_modules, tests and documentation private. Apply equivalent CSP/headers at the public host.

## Verification

Run npm run typecheck, npm run lint, npm test, npm run build and npm run check. TypeScript checks private server modules and the HTTP entrypoint; ESLint checks server and browser source. Unit/route tests cover the schema, exact signature, 201 and duplicate 200, 400/401/429/5xx, timeout at exactly 10 seconds, safe logs, honeypot, rate limits, server-created identifiers, authenticated retries and origin/token checks.

submission-contract-verification.json records browser checks against a controlled HTTP receiver that verifies the exact supplied contract. Its screenshots show desktop and mobile confirmations. It does not assert delivery to a live OS. Earlier v3/v3.1 reports describe historical checks.

Before live use, set real server-only configuration and run a controlled enquiry against the intended OS instance, verifying its internal record and returned reference. Confirm OS record ownership, notification behavior, retention/deletion handling and hosting logs separately. No notification email, automatic WhatsApp message, payment or AI-agent execution is added by the website adapter.

## Sending availability and release readiness

GET /api/submissions/status returns only onlineSubmissionEnabled, derived from validated private configuration without calling OS. The visitor sees manual sending options early when online sending is disabled or cannot be checked. No internal reason is exposed. Configuration readiness is not a live-delivery guarantee. See PRODUCTION-READINESS.md for release gates and the separate private readiness:check command.
