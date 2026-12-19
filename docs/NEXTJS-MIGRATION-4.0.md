# Next.js migration — preserve the accepted experience

The public website now runs on Next.js 16.5.3, React 19.3.1 and the App Router. The accepted design, content, pricing rules, forms, downloads, WhatsApp links and motion remain in place. All 28 public routes are prerendered. The three enquiry endpoints use Node.js Route Handlers and the existing bounded, signed submission pipeline. No OS/database work is included.

## Rendering and interaction boundaries

`scripts/build.mjs` remains the accepted content-authoring pipeline for this first migration. `scripts/build-next-content.mjs` compiles that content into HTML syntax trees during the build. Server Components render those trees through React's JSX runtime; page HTML is not injected through a page-sized `dangerouslySetInnerHTML`. The parser and source trees stay on the server. JSON data scripts use an explicit escaping boundary.

`components/ContentTree.tsx` adds responsive Next.js image URLs while keeping the wordmark and small/vector images in their existing form. The layout retains current classes and semantic structure. Page-specific content trees, styles and data are generated artifacts rather than committed HTML files.

The existing enquiry, estimate, resource and motion controllers are retained behind the small `PublicRuntime` Client Component. They initialize once after hydration. Native document navigation is intentional during this first migration: their current lifecycle depends on a new document. Do not replace those anchors with client-side Next links until the controllers have been moved into React state/effects with proper cleanup. This is a Next.js replatform with a compatibility layer, not a complete rewrite of every interactive controller.

## Performance

Public content is prerendered and can be served from the CDN. Next.js optimizes larger raster images into responsive variants. Fonts and versioned feature assets receive long-lived caching. Low-priority preloads make the retained feature scripts available before their post-hydration initialization. Cubes, quote tools and other route-specific scripts remain scoped to their existing routes. Background motion still settles after 4.5 seconds and respects reduced motion, data saving, off-screen visibility and dialogs. There are no public playback controls.

Next.js adds framework JavaScript. A local mobile-sized Chromium observation measured approximately 20 KB of gzip-normalized JavaScript for the prior static homepage and 161 KB for this Next.js homepage. This is a migration cost, not a speed improvement. The single local LCP observations are not field Core Web Vitals and are not a defensible performance promise. Preserve a small client boundary and measure future graphics on real mobile connections. Richer graphics are a later phase.

## Script policy and release build

The previous `script-src 'self'` policy blocks Next.js inline startup payloads. SRI on external files alone did not solve that browser failure. The release keeps static rendering and strict script permissions by hashing the exact prerendered inline startup scripts after `next build`. `scripts/seal-static-csp.mjs` reads standard Next output and Vercel static/prerender fallback output, then adds route-specific policies to the Next manifest and Vercel Build Output configuration. It does not allow `unsafe-inline` or `unsafe-eval`.

This adapter depends on Next's build manifest format and is explicitly pinned to 16.5.3. An upgrade must review the adapter, rerun browser checks with the actual production headers and verify the Vercel preview before promotion. The build checks fail if the installed Next version differs, a static page is missing a policy or a policy exceeds the header budget. The fallback pages also receive their generated permissions. API and other defensive headers remain in place.

Vercel packages its adapter output before a post-build manifest edit can change platform headers. The release therefore uses a deterministic build ID and two builds: the first collects exact startup permissions, and the second supplies them through Next's supported `headers()` configuration before packaging. The final verification fails if any permission differs from the final emitted page. Vercel's hashed `server/route-cache` storage is included in collection.

`npm run verify:release` runs content compilation, strict application/server type checks, lint, 33 unit/contract tests, the production Next build, script-policy sealing and checks for both the authoring output and the Next output. Checks cover all 28 public routes, 1,318 normalized Next references, exact script permissions and absence of intake configuration from client chunks. The original content checks cover 1,476 references.

## Verification evidence

Local browser verification covers every public page, 35 responsive route/width combinations, Work active-label positioning, services dropdown placement, the WhatsApp widget, mobile navigation and five representative axe scans. A separate 32-case journey regression checks Academy resources, price categories, quote sharing privacy, print output and enquiry handoff, with four representative axe scans. These scans report no violations; they are not a complete accessibility certification.

All 28 legacy `index.html` routes redirect to their public paths. API status requests avoid an extra slash redirect. Missing intake configuration fails closed with the existing generic response. The one-page synthetic estimate PDF was rendered and visually inspected. Browser enquiry endpoints are mocked, and local API integration uses an unconfigured intake; no real customer submission is sent.

The custom missing-page screen also avoids inline styles. Its production browser check returns 404 with no script/style-policy violations or JavaScript errors.

Evidence is retained outside the public repository as `outputs/Shadowroot-4.0-*` in the Codex workspace. The in-app Browser bridge was unavailable, so standalone local Playwright was used. Deployment and header verification are recorded separately with the release evidence.
