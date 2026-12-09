> Historical version-two foundation record. Current version-three decisions and evidence are in the root design/art-direction documents, PROJECT_STATUS.md and verification.json.

# Design and architecture

## Design system

The accepted near-black `#111410`, warm white `#f0f1e9`, muted sage `#a4ac9b`, lime `#c3f276` and paper `#e9ece3` remain the core tokens. Cyan `#65d9cc` is a secondary editorial accent, rather than a replacement palette. Arial/Helvetica and Georgia remain local system font choices. No external font requests are required.

The site uses a 1440px main shell, editorial split compositions, service artwork, a varied capability grid, restrained borders and light sections for the finder and Academy. The original root sculpture remains the homepage visual. The supplied official wordmark identifies the business; the branching root motif remains a decorative detail in the retained studio section.

Shared navigation collapses at 1100px; content adapts at 1200, 1100, 850 and 560px. The existing base sheet is retained in `styles.css`, while `enhancements.css` contains the expansion. Body content is set at 16px or above; secondary labels and mock interface artwork may be smaller. Reduced motion suppresses transitions and pointer movement.

## Source and generation

- `content.mjs`: structured business, services, product, Academy and content-verification data.
- `templates/home-v1.html`: retained original homepage composition.
- `scripts/build.mjs`: shared layout, route templates and static export.
- `site.js`: navigation, solution finder, guided discovery and workflow demonstration.
- `assets/`: local images and vectors.
- `build-manifest.json`: generated route list used by checks and the local server.
- `dist/`: generated public deployment files only.

The generator updates the source HTML routes and recreates the fixed `dist/` directory after checking its resolved location. Edit content/templates, then build; direct edits to generated pages will be replaced. The source includes the previous `app.js` and `check.mjs` for history, but the expanded public pages load `site.js` and use `check-v2.mjs`.

## Runtime

All 22 routes are real static HTML pages with meaningful content. Navigation and content remain available without client rendering. Local relative links use `index.html` so pages also open directly from disk. The preview server accepts both clean routes and explicit HTML paths.

Browser interactions require JavaScript. The finder reads a deliberately limited public service map embedded as non-executable JSON. It uses deterministic mappings, not an AI service. Brief answers remain in page memory; no database, browser storage or external API is used.

## Security assessment

The local preview server allows only listed public page files and flat local asset paths, rejects unsupported methods and protects resolved file paths. It sets CSP, anti-framing, MIME-sniffing, referrer and permissions headers. Browser checks confirmed source files are unavailable through the preview and POST is rejected.

User-provided brief content is assigned with `textContent` and encoded into communication links. Clipboard denial has a download fallback. This is a functional review of a static website, not an independent security audit. Production hosting must apply equivalent headers and HTTPS. If server submissions are added, validation, rate limiting, spam controls, delivery tracking and retention must be implemented on that server.

## SEO

Each route has a unique title, description, semantic H1, internal links and Open Graph metadata. A supplied social graphic is included. Set `SITE_URL` to the final public origin when building to emit absolute canonical/OG URLs and a sitemap. No invented public domain or structured accreditation claim is used.
