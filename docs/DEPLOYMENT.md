# Build, deployment and maintenance

Use Node.js 24 LTS (the deployed runtime is pinned to 24.x). Runtime dependencies are pinned in package.json and package-lock.json; install with npm ci.

## Required checks

Run npm run verify:release: it performs typecheck, lint, tests, build and static validation. GitHub Actions and the Vercel build command run this same gate. The generator emits 23 public pages and referenced assets into dist/. Server-side submission code runs directly in Node and uses Zod from the pinned runtime dependencies.

## Local preview

Copy .env.example to a private .env, configure the server values described in INTEGRATION.md and run npm run dev. The preview defaults to http://127.0.0.1:4173. Without valid intake configuration, the public site and contact alternatives work while online submission fails closed with a generic error.

## Production

Run npm start behind the HTTPS reverse proxy. The Node server serves a strict public file allowlist and the same-origin /api/submissions and /api/submissions/token endpoints. HOST defaults to loopback; set an appropriate interface only when the chosen deployment requires it. Configure the exact SITE_ORIGIN, server-only SHADOWROOT_OS_BASE_URL and SHADOWROOT_WEBSITE_INTAKE_SECRET.

For separate static hosting, publish only dist/ and route the same-origin API paths to the Node service. Uploading dist/ alone cannot process submissions. Never serve the full repository, .env, server modules, dependencies, tests, governance files or documentation as static files. The source archive is for a developer/private server, not a public web root.

Set SITE_URL to the final HTTPS origin before building for absolute canonical/Open Graph URLs and a sitemap. Use a host that supports directory index.html routes. Preserve the security headers from server.mjs, including same-origin script/style/connect restrictions and disabled framing/browser permissions. Fetch-based form submission uses connect-src self; traditional form navigation remains disabled.

Configure TRUSTED_PROXY_IPS only for controlled proxies that set X-Forwarded-For properly. Per-process limits are not shared across replicas; use a shared edge limit for multi-instance hosting. Verify actual production headers, server settings, certificate, safe logging, contact app handoffs and a controlled OS receipt before public activation. No domain, DNS or public deployment changes are included in this release.

## Maintenance

Business content: content.mjs. Page generator: scripts/build.mjs. Shared enquiry form: scripts/experience.mjs and site.js. Private Zod validation, HMAC/forwarding and route: server/. Browser exploration: experience.js. Rebuild after source changes and rerun meaningful interaction checks. Keep original assets and publication boundaries intact. The generator recreates only its fixed project-local dist/ output; keep hand-authored source and backups outside it.

## Vercel

The linked project is shadowrootsec-5679/shadowroot-website. vercel.json builds dist/ and deploys the three web-standard API functions at /api/submissions, /api/submissions/token and /api/submissions/status. server/vercel-submissions.mjs preserves the bounded request stream and uses Vercel’s provider-overwritten IP header for the per-instance client limit. The platform function timeout is 30 seconds, leaving room for the pipeline’s 10-second OS timeout.

Only production SITE_ORIGIN and SITE_URL are configured during publication. The real SHADOWROOT_OS_BASE_URL and SHADOWROOT_WEBSITE_INTAKE_SECRET must be added as private production values before online submission can forward. Requests fail closed with a clean 503 until then; WhatsApp/email alternatives remain available. No placeholder shared key is deployed.

.vercelignore excludes environment files (including the CLI-generated OIDC .env.local), screenshots, dependencies and generated dist/ from uploads; Vercel builds fresh public output. Private server code is bundled only into API functions. Production security headers are configured in vercel.json. Local .vercel metadata is ignored by Git.

Version 3.3 includes tests and required documentation as private Vercel build inputs so the full release gate can run. These are not static web content. The public sending-status endpoint returns one boolean; operator diagnostics remain private. See PRODUCTION-READINESS.md.
