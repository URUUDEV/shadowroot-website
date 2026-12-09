# Compact experience — version 3.4

Prepared 9 December 2026.

The graphite/cyan identity, supplied wordmark and signature root sculpture remain. The shared compact layer reduces spacing, card heights and repeated homepage content, and uses Manrope's variable weight axis for the interface and headings. Georgia remains an occasional editorial accent. Body text and inputs stay readable; compaction comes from composition and shorter journeys.

## Visitor changes

- Slim sticky navigation and a mobile contact bar. The inline enquiry page suppresses the competing contact bar.
- All five service cards have coordinated graphics. Cloud and consulting use original graphite/cyan SVG illustrations, which are decorative concepts rather than product screenshots.
- Virtual Ink has desktop, mobile and complete-board views. A native dialog opens the supplied image at full size with scroll inspection, Escape dismissal and restored focus. Original supplied image bytes are unchanged.
- The enquiry has three stages: Your needs, Your details, Review & send. Optional project context expands inside the details stage. The existing solution finder carries its service selection into the form and displays a context label.
- The review includes the draft, contact consent, genuine sending availability, explicit online sending and manual WhatsApp/email alternatives. Copy/download remain local visitor actions. No client answers are persisted in browser storage.
- Gentle section entrances and button/preview feedback use CSS and IntersectionObserver. Reduced motion, data-saving mode and constrained devices retain static visuals. Content is visible by default when JavaScript is unavailable; no animation framework or external runtime was introduced.

## Integration boundary

Field names, four submission categories, same-origin API routes, consent validation, honeypot, rate limiting, signed payload bytes, timeout, server-owned IDs and safe error handling are preserved. The website still does not connect directly to a database, supply tenantId, expose server credentials or assert acceptance before an OS response.

Antigravity owns the OS receiver and production environment. No OS implementation or configuration was edited for this phase. Real intake activation and a controlled live acceptance check remain pending.

## Sources and maintenance

- `compact.css` is loaded last, after the existing semantic theme. `compact.js` contains the preview and section-entry enhancement.
- `scripts/enquiry.mjs` owns the shared three-stage form, and `scripts/showcase.mjs` owns the supplied-image preview. Rebuild generated HTML after editing.
- [Manrope metadata](https://github.com/google/fonts/blob/main/ofl/manrope/METADATA.pb) and [font licence](https://github.com/google/fonts/blob/main/ofl/manrope/OFL.txt) are the upstream sources. The font and complete OFL licence are served locally as `assets/manrope-variable.ttf` and `assets/manrope-license.txt`; browsers make no font-CDN requests.
- `assets/cloud-foundations.svg` and `assets/strategy-pathways.svg` are original vector artwork created for this refresh. No supplied graphics were overwritten.

## Verification evidence

The release gate runs typecheck, lint, unit/route tests, production build and static reference checks. The controlled-receiver browser regression verifies all four enquiry types, HMAC over the transmitted bytes, receipts, consent, preserved retries and a duplicate without a reference. It does not connect to the live OS.

`compact-ui-verification.json` records responsive and interaction results; `readiness-flow-verification.json` records unavailable/offline/no-JavaScript handling; `submission-contract-verification.json` records the controlled signing test. Screenshots beginning `compact-` are local visual evidence and are excluded from deployment uploads.

The headless browser cancels all tested download types, including an unchanged same-origin text file. The download event, filename and generated brief text are verified; persistence of the downloaded file is not verified in this environment. Public production rendering and live OS acceptance remain separate checks.
