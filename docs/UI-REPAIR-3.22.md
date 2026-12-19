# 3.22 — navigation, motion and contact repairs

## 3.22.1 update — remove playback controls

The owner requested removal of the visible pause button. Page-motion controls and the separate Labs cube control are now removed at the source. Background motion settles automatically after 4.5 seconds; reduced-motion, data-saving, off-screen and dialog handling remain automatic. Cubes remain pointer-driven without autoplay or a playback button. The footer retains its existing display preferences.

The release gate passes with 30 tests and all 28 generated pages checked. A focused browser check confirms that playback controls are absent on all pages, Aurora and interior animation stop automatically, reduced motion is respected, and Labs cubes still respond to the pointer. No JavaScript errors were reported in that check. Evidence is retained outside the repository as `outputs/Shadowroot-3.22.1-*`.

## 3.22.0 changes

Clicking Work previously exposed a clipped, misplaced label. The owner also reported incorrect transitions, problems with the WhatsApp widget and wording, and requested removal of the ribbon and restoration of the pill menu.

The existing React Bits Pill Nav adaptation is restored using native links, rolling label faces and rising hover fills. The active page uses the same correctly positioned face as hover, and service dropdown positioning is relative to its Services pill. Desktop and mobile navigation retain keyboard access, Escape handling and current-page indicators. Reduced motion removes the rolling transition.

The custom ribbon source files and bundle entries are removed, together with the homepage fallback sculpture. A muted React Bits Aurora background replaces that decoration on the homepage. This static-site adapter retains the pinned upstream WebGL2 shader and colour helpers; it does not introduce a React runtime. Source, revision, hash and licence are recorded in `aurora-3.22-provenance.json`. The prior pill integration is recorded in `pill-nav-provenance.json`. Both retain the attribution and MIT + Commons Clause terms in `assets/react-bits-license.txt`.

Aurora uses one layer, no pointer interaction, a bounded render buffer and a maximum 24 rendering updates per second. It respects the existing pause control, reduced motion, data saving, off-screen visibility, hidden documents, dialogs and printing. Unavailable or lost graphics retain a static glow and readable content.

The WhatsApp widget links to the approved business number, with a visible desktop label and a matching accessible name. Mobile uses a compact labelled icon. It hides during the navigation and enquiry overlays and on the inline project form, with footer space reserved for the floating control. No automated message or new promise of response time is introduced.

Work descriptions now use concise names-only publication wording, without invented catalogue IDs. Scope, delivery status and results still require review. Estimate screens, copied summaries and printed estimates display readable billing periods instead of internal codes. All minified script and stylesheet URLs include the website version, preventing a new page from reusing a cached stylesheet from a prior release.

## Verification

- `npm run verify:release`: typecheck, lint, all 30 unit/contract tests, production build and checks for all 28 pages and 1,476 local references pass.
- Browser audit: all 28 pages return successfully, without reported JavaScript errors or failed asset responses. Five main routes are checked at seven viewport widths (35 combinations). Actual Work navigation, active label bounds, service dropdown positioning, WhatsApp visibility, mobile navigation and modal behavior pass. Five representative axe scans report zero violations.
- Public journey regression: 32 route/viewport combinations, service finder, pricing categories, Academy filters/downloads, selection-only quote sharing, print output and enquiry handoff pass. Four representative axe scans report zero violations. The one-page synthetic estimate PDF was rendered and visually inspected.
- Software-WebGL checks verify rendering, pause/resume, reduced motion, off-screen suspension, context-loss fallback and unavailable-graphics fallback without JavaScript errors.

The in-app Browser bridge was unavailable, so local standalone Playwright was used. Screenshots, PDF and JSON evidence are retained outside the public repository as `outputs/Shadowroot-3.22-*` in the Codex workspace. These are representative browser and automated accessibility checks, not guarantees for every device. Enquiry endpoints are mocked for browser tests; no real enquiry or WhatsApp message is sent. The signed intake contract, approved prices and Shadowroot OS/database are unchanged.
