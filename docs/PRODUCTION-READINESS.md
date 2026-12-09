# Production readiness and enquiry flow — version 3.4

Prepared 9 December 2026. This phase improves visitor handling and release checks while real OS delivery remains disabled.

## Visitor behavior

GET /api/submissions/status returns only {onlineSubmissionEnabled:boolean}. This reflects validated website configuration, not OS reachability or confirmed delivery. It makes no upstream request and exposes no destination, key, tenant, internal diagnostic or visitor data.

When online sending is enabled, the existing signed form/token/receipt pipeline is unchanged. When it is disabled, the form explains this before asking for personal details, keeps the guided brief and offers WhatsApp/email, copy and download. A check-again control preserves all entered answers. If availability cannot be checked, or the site is opened as a file, manual contact remains usable. No manual handoff is described as a received online submission.

The enquiry now uses three stages (Your needs, Your details, Review & send), with optional context in the details stage. Both Professional/Explorer modes remain. No-JavaScript visitors receive direct contact links. The form has an explicit POST action, so its data cannot accidentally be submitted through a browser GET query string. Security controls, consent and the exact OS payload contract remain intact.

## Release gates

Run npm run verify:release. It runs typecheck, lint, all Node tests, the production build and static page/reference validation. Vercel uses this command before publishing. GitHub Actions runs the same command on main pushes and pull requests, with Node 24, pinned action commit SHAs, read-only repository permission and no persisted checkout credentials. It does not require or transmit real OS secrets.

Tests and the documentation required by static validation are uploaded as private build inputs. Screenshots, runtime environment files, OIDC values, dependencies and generated output are excluded from source uploads. Only generated dist/ assets and bundled API functions form the deployment.

## Private configuration check

Run npm run readiness:check in the intended website server environment. It prints booleans for origin, destination, signing-key format and trusted-proxy configuration, and exits 1 when configuration is incomplete. It never prints values. It does not contact OS or prove a real enquiry can be accepted. It is intentionally separate from the release gate: a site with working manual contact options can still be published without online intake.

On the local project this command correctly reports not ready. Vercel production currently has SITE_ORIGIN and SITE_URL only. The exact /api/v1/intake/website-submissions route is absent from the previously supplied local OS folder. No real OS URL or shared secret was invented or added.

## Remaining live-delivery steps

1. Run or deploy the intended OS with its real database/login and exact website-intake contract. The legacy v3.1 receiver has a different URL/signature/payload and must not be substituted.
2. Configure the matching 64-character hex shared key privately on both servers and the website SHADOWROOT_OS_BASE_URL. Keep both server-only. Never paste the key into public source or browser code.
3. Redeploy/restart to load the settings, then make a clearly marked controlled enquiry. Verify the returned reference and the corresponding OS record. Check retry, audit handling and actual notification behavior.
4. Confirm record ownership, retention/deletion handling, HTTPS, hosting logs and a shared edge rate limit if there are multiple website instances.

These operational steps remain pending. No live OS acceptance, automatic outbound message, payment, enrolment or AI execution is claimed.

## Compact refresh

Version 3.4 preserves the exact intake contract while tightening presentation and shortening the enquiry. See [COMPACT-REFRESH.md](COMPACT-REFRESH.md). All 23 routes passed responsive checks at 320, 768, 1024 and 1440 pixels. The local homepage is 26% shorter on desktop and approximately 25% shorter on mobile than the previous screenshots at the same widths. These are page-height measurements, not loading-performance claims.

## Executed checks

The full local release gate passed with 22 tests and 23 generated pages. The exact-contract browser regression passed nine check groups against a controlled receiver, including all four categories and a lost-acknowledgement duplicate retry. The fallback browser check passed nine groups across desktop/mobile, both modes, unknown network availability, file preview, no JavaScript, recheck with retained data, safe downloads, modal focus and private-source isolation. No POST occurred in the fallback test and no browser runtime errors occurred.

See readiness-flow-verification.json, readiness-direct-desktop.png, readiness-direct-mobile.png and submission-contract-verification.json. Screenshots were visually reviewed. Live production rendering and OS delivery are separate from these local checks.
