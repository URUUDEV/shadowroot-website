# Public launch — 4.6

Outcome: prepare the existing website for a controlled first launch on https://shadowroot-website.vercel.app, with accurate sharing/search metadata, useful recovery from a missing page and an operator-friendly verification path. A custom domain is optional for this first launch.

## This release

- One validated public canonical origin is shared by Next.js metadata and the content build. It never comes from request headers, preview hostnames or private OS configuration.
- Every public page has a canonical sharing URL, a described 1200 × 630 social preview, an explicit large sharing card and a deployment-specific indexing policy.
- Preview/development builds receive noindex metadata, a matching response header and robots.txt that disallows crawling. Production publishes the sitemap and discourages crawling API endpoints. These controls do not grant or restrict access.
- A branded, borderless missing-page experience offers direct routes to services, estimates, work and the team. It works without scripts.
- The global 404 owns its document language and dependencies because the existing root layout is inside the dynamic public route. It uses the pinned framework's experimental globalNotFound option, as described in the [Next.js convention](https://nextjs.org/docs/app/api-reference/file-conventions/not-found). Its generated route remains /_not-found in the reviewed 16.5.3 loader; the existing exact-CSP adapter and added 404 asset/language checks cover that output. Recheck this integration on a framework upgrade.
- A bounded, read-only launch command checks published pages and reports intake configuration separately from actual OS delivery. It never posts enquiries.
- Setup and deployment documents describe the actual Next.js runtime rather than the earlier static export.

## Launch decisions and remaining owner actions

The owner chose the Vercel address for launch on 27 December 2026. No domain purchase, DNS change or email-provider activation is required by this release. A team member will check enquiries; their identity, coverage and checking schedule have not yet been supplied. Do not publish a response-time guarantee until that is agreed.

Before actively promoting the site, name the enquiry owner and backup, confirm they can access the intended OS inbox/email/WhatsApp channels, and confirm one current controlled enquiry appears in the OS inbox. Previous API acceptance and owner confirmation are recorded in PRODUCTION-READINESS.md; the current configuration status alone is not new delivery evidence.

The website can accept manual email/WhatsApp contact while OS delivery or database work is being reviewed. OS database migrations, client billing, payment collection, automated reminders and paid Academy enrolment remain outside this launch. Do not describe those as active.

## Acceptance and evidence

Run npm run verify:release, then check the public production origin with npm run launch:check. Verify mobile/desktop navigation, keyboard focus, the quote-to-enquiry handoff, disabled/unknown/failed submission recovery, the missing-page routes, and reduced motion. No test should send a real enquiry unless that is an intended, clearly labelled test.

Report the exact commit/deployment, executed checks and limitations. Automated accessibility checks and local browser performance are not a full accessibility audit or field Core Web Vitals measurement. The public website launch and completion of the private OS are separate milestones.
