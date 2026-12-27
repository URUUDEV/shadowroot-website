# Academy 4.5

Outcome: help a small-business learner find a starting pathway and useful references without expanding the catalogue or promising enrolment.

- Three existing planned pathways remain. A local goal selector suggests one; it does not assess eligibility, hide alternatives or create a learner profile.
- Each pathway links to relevant existing service pages. All five services are covered.
- One membership explanation replaces repeated price blocks. The approved catalogue remains the source of the ZMW 99/month starting offer.
- Resource search intersects topic and all query words. Count, empty state and a reset action explain the results. Existing GitHub destinations and both PDF downloads are retained.
- The original workbench illustration replaces the older Academy masthead artwork. No new generated people or fabricated classrooms.
- Future tracks and detailed membership terms use native expandable sections to reduce repetition and page length. The planning status, non-reservation notice and starting price remain visible.
- Controls are progressively enhanced. With scripts unavailable, all pathways, resources and PDFs remain readable; inactive search controls stay hidden.

Boundaries: page-local state only; no storage, tracking, new network calls, student accounts, payments, applications or OS database changes. Existing enquiry consent and submission rules apply when a visitor registers interest. Dates, instructors, access and enrolment terms remain unconfirmed. The future specialist programme remains a separately labelled planning direction.

Acceptance: known goals map to valid pathways; unknown goals reset; search and topic filters combine; empty results can be cleared; keyboard focus moves to the suggested pathway; enquiries keep the chosen pathway; downloads respond as PDF; no overflow at 360/390/768/1440 px or 200% reflow; reduced motion and no-script content remain usable. Production checks and verification evidence are recorded with the release.

Verified locally against the production build: `npm run verify:release` passed type checking, ESLint, 46 tests, two production compilation passes, static references and exact CSP checks. `npm audit --json` reported zero known vulnerabilities. Browser checks covered all 28 public routes, the three pathway choices and enquiry context, combined search/empty/reset states, PDF signatures, expanded membership/future-track sections, keyboard focus, four viewport widths, enlarged text and reading with JavaScript disabled. Five axe WCAG-tagged scans reported no violations. No browser errors or failed assets were recorded.

The browser checks used an isolated local Chromium session because the desktop browser connection was unavailable. Submission endpoints were intercepted; no real enquiries were sent. Physical-device behaviour, actual enrolment operations and the deferred OS database setup are outside this release. Automated accessibility checks are a useful baseline, not a full conformance audit.
