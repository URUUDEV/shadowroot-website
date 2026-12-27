# Build, deploy and operate — current Next.js runtime

## Local and production commands

Node.js 24.x; npm ci installs the lockfile. npm run dev compiles accepted content and starts Next.js on port 3000. npm run verify:release is the required release gate. npm start serves the completed production build on port 3000; use its --port option when needed.

The app has 28 prerendered public routes and Node handlers at /api/submissions, /api/submissions/token and /api/submissions/status. The .next/ directory is deployment output. dist/ and .generated/ are intermediate content build products, not substitutes for the deployed Next.js app.

## Vercel

Team: shadowrootsec-5679. Project: shadowroot-website. Repository: URUUDEV/shadowroot-website. The production branch is main. The public alias is https://shadowroot-website.vercel.app.

vercel.json selects Next.js, npm ci, npm run verify:release and .next/. Non-production branches produce previews. Review the exact preview commit and its public startup policy before advancing main; then verify that the production alias serves that commit.

The build runs Next.js twice. The first pass collects exact executable startup-script hashes; the second packages those permissions with the deployed pages. scripts/seal-static-csp.mjs verifies the pinned Next.js adapter. Do not add unsafe-inline or unsafe-eval, remove a build pass or upgrade the framework without reviewing this adapter. Custom security headers are configured in next.config.mjs.

## Configuration

- SITE_URL: public canonical HTTPS origin, defaulting to the Vercel production alias. Metadata and sitemap use this one source. Local HTTP loopback origins are allowed for checks.
- SITE_ORIGIN: exact server-side origin allowed to make enquiry writes; no trailing slash. This is not used as the canonical URL.
- SHADOWROOT_OS_BASE_URL and SHADOWROOT_WEBSITE_INTAKE_SECRET: private server-only integration configuration. Use real values only in the intended environment; never retrieve or print them for routine verification.
- TRUSTED_PROXY_IPS: relevant to the standalone Node adapter only. The Vercel adapter separately recognises the provider-controlled client-IP header.

VERCEL_ENV=production permits indexing. Preview/development environments return noindex metadata and X-Robots-Tag and disallow crawling in robots.txt. These are publishing controls, not authentication. Protect private previews with the platform's access settings when required.

For a future custom domain: verify ownership and HTTPS, decide the primary hostname and redirects, update SITE_URL and SITE_ORIGIN together, redeploy, then rerun the public checks and one controlled enquiry receipt check. A domain purchase and email-provider setup are separate actions and have not been performed by this release.

## Verification and recovery

Run npm run launch:check -- <production-origin> after building and deploying. It performs bounded public GETs only and reports configuration separately from live delivery. Desktop/browser access may differ from cloud connectivity; report a connection failure rather than treating it as proof the site is down. Check the alias/commit and live page security policy through the hosting tools when local network access is unavailable.

The public status endpoint exposes only onlineSubmissionEnabled. A true value means configuration passed validation, not that OS is reachable or a record was saved. A receipt from a controlled enquiry and confirmation in the OS inbox are separate evidence. Browser checks should intercept write endpoints unless a real test is explicitly intended.

Rollback to the previous known-good production deployment if the released customer journey breaks. Confirm the alias, script permissions, contact alternatives and affected flow after rollback; restore the platform's normal production assignment behaviour before the next release.

Keep logs free of credentials and raw enquiry answers. In-process rate limits are not a distributed quota; shared edge limits and alert ownership remain operational review items. The public website never connects directly to the OS database. Website releases do not authorise OS migrations, billing activation or outbound customer messages.
