# Service comparison and shortlist — version 3.6

Prepared 9 December 2026. This phase helps visitors choose a useful scope and bring it into a single enquiry.

## Visitor experience

- `/services/compare/` compares the five existing public service areas using the same categories: good fit, scope options and what to prepare. It uses the existing offerings and boundaries; prices, guaranteed timing, completed engagements and regulated security availability are not invented.
- Filters show all services, Build & connect, Plan & improve, or just the visitor's shortlist. Up to three services can be selected, removed or cleared. Controls show selected and full states with accessible announcements.
- Shortlist controls are also on each service page, alongside a comparison link and an expandable three-item preparation checklist. The Services menu, mobile navigation, footer and solution finder link to the comparison page.
- The shortlist survives ordinary navigation in the same tab using session storage. Only allowlisted public service identifiers are written. Corrupt values, unknown IDs, markup and duplicates are discarded. Denied storage falls back to page-only state. No enquiry answer or contact detail is stored by this feature.
- The main comparison action and its mobile contact action carry the selected areas into the existing three-stage brief. The first selected area fills the primary service selector. Related areas can be removed or cleared independently of the saved shortlist. Custom subjects and entered answers are retained when related areas are changed.
- No-JavaScript visitors retain all service information, full-scope links and a conventional enquiry link. Touch and keyboard visitors use ordinary buttons and links; removing a control restores focus to a useful target.

## Intake boundary

The existing signed intake schema is unchanged. The primary and related service names appear inside the existing message string. No `services`, `selectedServices`, `relatedServices`, tenant ID or other schema field is forwarded. Consent, honeypot, rate limiting, signature, timeout, retry handling and response checks remain in the existing pipeline.

Browser service query parameters contain public IDs only and are validated against the catalogue. Source paths sent to OS still omit query data. This change does not activate or deploy the OS, modify credentials, create a booking or supply a price.

## Source locations

- `scripts/service-decisions.mjs`: comparison data/markup and preparation checklists.
- `decisions.js`, `decisions.css`: tab-scoped choices, filtering, focus handling and responsive layout.
- `scripts/enquiry.mjs`, `site.js`: related service context and the unchanged submission boundary.
- `scripts/build.mjs`, `scripts/experience.mjs`: shared route, navigation and public catalogue data.

Existing React Bits-derived lighting applies to comparison cards. No additional library or external runtime is required.

## Verification

The release gate checks types, lint, the server/route tests, production build and local references. The browser harness uses a controlled local receiver to verify a real consent-gated submission, its exact HMAC bytes, strict payload shape, genuine reference and related service message. It also checks the selection limit, navigation persistence, custom subject retention, malicious/corrupt storage, service query filtering, keyboard focus, mobile handoff, disabled storage, no JavaScript, both presentation modes and every route at four widths.

Executed results are recorded in `decisions-verification.json`; screenshots beginning `decisions-` are local review evidence excluded from Vercel uploads. Controlled-receiver results do not establish live OS acceptance or public field performance.

Executed 9 December 2026: typecheck, lint, all 22 server/route tests, production build and 1,746 local references passed. All nine decision-flow browser groups passed with 24 routes checked at 320/768/1024/1440px, one controlled signed multi-service submission and no runtime/CSP errors or external requests. The existing four-category browser regression also passed all nine groups, including its failure/retry duplicate sequence (five controlled records, six signed requests).
