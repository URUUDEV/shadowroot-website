# Current launch status — 4.6

The current app is Next.js. Use [LAUNCH-4.6.md](LAUNCH-4.6.md) for this release and [DEPLOYMENT.md](DEPLOYMENT.md) for current commands. The owner has chosen the Vercel address for the first launch. A team member will handle enquiries; their name and checking schedule are still pending. The OS database setup remains deferred.

The record below is historical evidence, including a previously confirmed live OS receipt. It is not a current delivery or operational-readiness guarantee. Playback controls and the earlier static deployment instructions no longer describe the current interface/runtime.

---

# Production readiness and enquiry flow — version 3.9

Updated 15 December 2026. Live website-to-OS API acceptance is now verified for one synthetic general enquiry. Earlier local check results below remain dated evidence, not proof of all current production behavior.

Version 3.8 adds explicit Shadowroot OS submission labels, a private-workspace explanation and a contact-page entry point. Self-hosted Ubuntu Sans and a short Sankofa Display hero accent replace the previous active font pairing. The validated and signed intake contract is unchanged. See the 3.8 browser verification report for the updated interface; the live acceptance evidence below was recorded on version 3.7.

Version 3.9 adds a homepage-only cinematic background and opening sequence, with an accessible pause/play control, mobile limits and still alternatives. Dialog, off-screen, visibility, data-saving and reduced-motion behavior are covered in `docs/CINEMATIC-3.9.md` and its browser verification report. The enquiry pipeline, public forms and live intake contract are unchanged; this presentation check creates no additional OS enquiry.

## Live activation result

The public website returned HTTP 201 with `ok: true` and reference `SUB-610907BA-1FCB-4DA0-904B-D0995C2A644B` after its real token/POST flow. Both the website and OS deployments were Ready. A temporary Vercel Sandbox reached the public aliases without credentials or a protection bypass; the workstation itself still times out. The sandbox was stopped and deleted. OS rejected an unsigned POST with 401 and redirected unauthenticated dashboard access to login.

The owner subsequently replied "confirmed successfully" after the request to check the reference in the OS inbox on 15 December 2026. The intake verification task is complete with live API evidence and owner confirmation. Codex did not independently inspect the authenticated dashboard. Only one GENERAL_INQUIRY was sent; live duplicate replay, other categories and outbound notifications were not tested.

## Visitor behavior

GET /api/submissions/status returns only {onlineSubmissionEnabled:boolean}. This reflects validated website configuration, not OS reachability or confirmed delivery. It makes no upstream request and exposes no destination, key, tenant, internal diagnostic or visitor data.

When online sending is enabled, the existing signed form/token/receipt pipeline is unchanged. When it is disabled, the form explains this before asking for personal details, keeps the guided brief and offers WhatsApp/email, copy and download. A check-again control preserves all entered answers. If availability cannot be checked, or the site is opened as a file, manual contact remains usable. No manual handoff is described as a received online submission.

The enquiry now uses three stages (Your needs, Your details, Review & send), with optional context in the details stage. Both Professional/Explorer modes remain. No-JavaScript visitors receive direct contact links. The form has an explicit POST action, so its data cannot accidentally be submitted through a browser GET query string. Security controls, consent and the exact OS payload contract remain intact.

## Release gates

Run npm run verify:release. It runs typecheck, lint, all Node tests, the production build and static page/reference validation. Vercel uses this command before publishing. GitHub Actions runs the same command on main pushes and pull requests, with Node 24, pinned action commit SHAs, read-only repository permission and no persisted checkout credentials. It does not require or transmit real OS secrets.

Tests and the documentation required by static validation are uploaded as private build inputs. Screenshots, runtime environment files, OIDC values, dependencies and generated output are excluded from source uploads. Only generated dist/ assets and bundled API functions form the deployment.

## Private configuration check

Run npm run readiness:check in the intended website server environment. It prints booleans for origin, destination, signing-key format and trusted-proxy configuration, and exits 1 when configuration is incomplete. It never prints values. It does not contact OS or prove a real enquiry can be accepted. It is intentionally separate from the release gate: a site with working manual contact options can still be published without online intake.

Local readiness depends on private local configuration and is independent of the hosted environment. On 15 December 2026, hosted GET /api/submissions/status returned onlineSubmissionEnabled=true and a real enquiry received an OS-issued reference. The exact OS receiver exists and is deployed. No private environment values were retrieved for verification.

## Remaining operational checks

1. Confirm triage ownership and archive the explicitly labelled test when appropriate; the owner's successful intake confirmation did not separately confirm these actions.
2. Verify notifications only if configured; the website adapter itself sends no outbound email or WhatsApp message.
3. Confirm retention/deletion handling and production monitoring. The scoped recent OS error/fatal log query returned no groups during this probe, which is not a complete monitoring audit.
4. Confirm a shared edge rate limit for multiple website instances. In-process limits alone do not provide a distributed quota.
5. Resolve workstation/ISP reachability or use a suitable network for operator access; successful cloud delivery does not fix the workstation connection.

Live OS API acceptance is verified. No automatic outbound message, payment, enrolment or AI execution is claimed. No additional deployment or key rotation was needed during this check.

## Compact refresh

Version 3.4 preserves the exact intake contract while tightening presentation and shortening the enquiry. See [COMPACT-REFRESH.md](COMPACT-REFRESH.md). All 23 routes passed responsive checks at 320, 768, 1024 and 1440 pixels. The local homepage is 26% shorter on desktop and approximately 25% shorter on mobile than the previous screenshots at the same widths. These are page-height measurements, not loading-performance claims.

## Executed checks

On 15 December 2026, npm run verify:release passed: typecheck, lint, 26 tests, production build and static validation of 25 pages and 1,935 local references. The live API verification described above is separate from the following historical browser checks.

The full local release gate passed with 22 tests and 23 generated pages. The exact-contract browser regression passed nine check groups against a controlled receiver, including all four categories and a lost-acknowledgement duplicate retry. The fallback browser check passed nine groups across desktop/mobile, both modes, unknown network availability, file preview, no JavaScript, recheck with retained data, safe downloads, modal focus and private-source isolation. No POST occurred in the fallback test and no browser runtime errors occurred.

See readiness-flow-verification.json, readiness-direct-desktop.png, readiness-direct-mobile.png and submission-contract-verification.json. Screenshots were visually reviewed. Live production rendering and OS delivery are separate from these local checks.
