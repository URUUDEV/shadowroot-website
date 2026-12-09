# Shadowroot website — version 3.7

A cohesive graphite-and-cyan technology ecosystem with Professional and Explorer presentations of the same business website. The supplied logo, original image files, business records and working contact channels are preserved.

## Open and explore

Open `index.html`, or use Node.js 24 LTS and run:

```sh
npm ci
npm run dev
```

Visit **http://127.0.0.1:4173**. The header’s **Explorer** switch changes presentation and remembers the choice in this browser where storage is available. The default is Professional Mode. `explore/index.html` provides the ecosystem guide, public terminal and preference reset controls.

## Included

- 25 real static pages, including editable project starting points, service comparison and the existing business, product, Academy, trust and contact content.
- Professional and Explorer modes with a shared colour, typography, grid, content and enquiry system.
- Eight ecosystem areas, a diagram/list alternative and genuine local exploration progress.
- Six deterministic mission-to-service recommendations.
- An optional public terminal: `/help`, `/about`, `/services`, `/projects`, `/labs`, `/academy`, `/trust`, `/contact` and `/clear`. Commands only reveal public information and links.
- Names-only client dossiers, development-stage Labs pages and a proposed Academy skill path without fake achievements.
- Early sending-availability guidance, a usable manual contact path, and no-JavaScript contact links.
- Three enquiry stages: Your needs, Your details, Review & send. Optional project context expands inside the details stage.
- Safe text review, a draft reference, clipboard/download alternatives and the existing WhatsApp/email links.
- Reduced-motion and lower-powered-device static fallbacks, mobile navigation and keyboard dismissal/focus handling.

- Compact layouts, self-hosted variable typography, coordinated service artwork and a mobile contact bar.
- Supplied Virtual Ink design preview with desktop/mobile/complete-board views and full-size inspection.

## React Bits enhancements

React Bits-derived spotlight surfaces, headline blur reveal, metallic text sheen and media glare are integrated as progressive enhancements. Native CSS and Web Animations keep the current static site and enquiry pipeline. See `docs/REACT-BITS.md` for source, licence, motion limits and verification.

## Enquiry boundaries

Version 3.7 adds `/start-a-project/ideas/`: five editable starting outlines with selectable scope ideas, public-only share links and protected replacement of existing project drafts. Contact details and enquiry type are preserved. Starter context travels inside the existing message field. See `docs/PROJECT-STARTING-POINTS.md`.

Version 3.6 adds `/services/compare/`, a three-service shortlist, service preparation checklists and a multi-service enquiry handoff. Only public service IDs are kept in tab session storage; enquiry answers are never stored there. The exact intake schema is unchanged, with related service names carried inside the existing message. See `docs/SERVICE-DECISIONS.md`.

Email: **shadowrootsec@gmail.com**. WhatsApp business assistant: **+260 979 501 830**. Visitors can submit securely to the private Shadowroot OS enquiry inbox once the server-only connection is configured for /api/v1/intake/website-submissions. The website shows a receipt only after the OS saves the enquiry. WhatsApp/email remain manual alternatives. The website now implements the exact owner-provided OS intake contract; real server configuration and live delivery verification remain activation steps. See docs/INTEGRATION.md. The public terminal does not execute code, access operational systems or perform scans.

Presentation mode and explored public-area identifiers may be remembered locally. A short-lived HttpOnly retry cookie authenticates server-generated submission identifiers; it contains no raw enquiry answers. Written answers and terminal history are not saved in browser storage. No analytics, tracking or activity reporting was added. Reset controls are on the ecosystem page.

## Build and publish

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run check
```

For the visual site alone, publish **only `dist/`** after the public deployment decision. For online submission, run the Node server with its private configuration and route `/api/submissions` and `/api/submissions/token` on the same origin. Never expose server source or `.env` through static hosting. It contains only generated public pages and referenced assets; originals and source documents remain outside the export. Set `SITE_URL` to the final HTTPS origin before building for absolute canonical/OG URLs and a sitemap. Configure equivalent security headers at the chosen host. Published to https://shadowroot-website.vercel.app on 9 December 2026; no custom-domain DNS changes were made. Live OS intake activation still needs the real private settings.

## Editing

Business records: `content.mjs`. Shared pages: `scripts/build.mjs`. Experience composition: `scripts/experience.mjs`. Enquiry interface: `site.js`. Private bridge: `server/` and `server.mjs`. Modes, map and terminal: `experience.js`. Active semantic theme: `experience.css`, over the retained base sheets. Compact composition: `compact.css` and `compact.js`; form markup: `scripts/enquiry.mjs`; product preview: `scripts/showcase.mjs`. Rebuild after editing source; generated HTML will be replaced.

See `docs/COMPACT-REFRESH.md` for the version 3.4 visitor changes, asset provenance and verification boundaries. Local screenshots and `compact-ui-verification.json` record the current visual checks.

## Evidence and handover

See `verification.json` for executed browser results and actual local performance samples. These are local synthetic measurements, not production Core Web Vitals, certification or an independent security audit. The current screenshots include `preview-professional.png`, `preview-explorer.png`, `preview-ecosystem.png`, `preview-terminal.png`, `preview-academy-v3.png` and `preview-mobile-v3.png`. Previous versions are preserved in their archives and the work backups.

The root art-direction, colour, grid, motion, design, generation, asset and visual-QA documents describe the decisions and limitations. `docs/asset-register.json` audits every source asset, and `docs/original-asset-integrity.json` verifies that all 21 pre-existing asset files remain unchanged. Client case-study details and genuine screenshots for other Labs products remain pending; none were fabricated.

The current exact-contract tests and browser evidence are in submission-contract-verification.json. See docs/INTEGRATION.md for the server-only environment variables, signature, payload, retry semantics and production limitations. Earlier verification files are historical.

## Production readiness

Use npm run verify:release for the complete release gate. GitHub Actions and Vercel run this before a release is accepted. npm run readiness:check is a separate private configuration check that never prints URLs or secrets and does not verify live delivery. See docs/PRODUCTION-READINESS.md for the visitor fallback behavior, executed checks and remaining OS activation steps.
