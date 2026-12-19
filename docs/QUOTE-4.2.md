# 4.2 — estimate to enquiry

The public quote route now renders `components/QuoteBuilder.tsx`, a native React Client Component within the prerendered Next.js page. The customer journey has four stages: scope, extras, payment and review. The existing open design, typography and background are retained. A mobile total stays below the navigation; the floating WhatsApp shortcut is hidden on this route on phones to avoid covering form fields. WhatsApp remains available through the enquiry and contact pages. Mobile inputs use 16px text.

The approved catalogue is unchanged. The calculator includes the first billing period of recurring selections in the initial total, separates future renewals and requires a combined initial estimate of K500–K20,000. The domain request has no assumed cost. Taxes and other unpriced costs still need administrator confirmation within the cap. Payment eligibility is calculated from the current total. An ineligible plan changes to split payments with a visible explanation; custom enterprise milestones remain unpriced schedules for administrator agreement. No payment is collected.

The builder retains selection-only sharing, copying and print/save-PDF. Shared links omit written goals, contact information and incoming tracking parameters. Written answers remain in page memory and are not saved to browser storage. The form uses POST rather than a native GET fallback, so written requirements cannot become URL query parameters when JavaScript is disabled. A no-script note provides direct contact details.

## Enquiry handoff

`PublicRuntime` announces readiness after the retained controllers load. The quote's handoff button waits for that readiness and emits a bounded `shadowroot-quote` event. `site.js` owns the existing enquiry dialog and secure sending flow. It carries the business goal forward and attaches the estimate separately from the optional requirements field. If the existing needs are valid it opens at contact details. Existing notes, contact details and manually entered budget are preserved. Updated selections replace the prior attachment; removal preserves the customer's own notes. Consent is cleared after a new attachment or removal. An enquiry already being sent or received cannot be modified through this handoff.

The attachment is plain text and is visible in the review, downloaded brief, WhatsApp/email draft and same-origin submission message. It is an indicative request for human review, not a machine-approved quotation or an OS billing record. The existing 5,000-character message limit remains enforced. The server-side schema, anti-spam, retry handling, signing and OS intake contract are unchanged. No database or mail-provider setup is included.

## Remaining migration boundary

The old quote controller and `quote-tools.js` are retired. `quote.js` now handles only the pricing page's equivalent billing-period display, and is not loaded on `/quote/`. The static authoring pipeline provides a non-interactive fallback for quote content; the Next.js route is the source of the interactive UI. The shared enquiry, menu and other native controllers are still initialized through `PublicRuntime`. Native document navigation remains necessary until those controllers are migrated with lifecycle cleanup.

## Verification

`npm run verify:release` passes application/server type checks, lint, 36 unit/contract tests, both production builds, exact static script-policy verification and checks for all 28 public pages. New unit coverage checks exact monetary input, payment eligibility changes, quote caps and bounded attachment summaries.

Local browser checks cover all 28 routes, four viewport widths (360, 390, 768 and 1440px), the four-step flow, first-period costs, payment fallback, the combined cap, custom milestones, shared-link privacy, printing, existing-draft preservation, estimate replacement/removal, consent, retry after a simulated failure and confirmed receipt. Five representative axe scans report no violations; this is not complete accessibility certification. Browser requests to the submission endpoint are mocked. No real enquiry is sent and no OS database work is performed.

Evidence is retained outside the repository as `outputs/Shadowroot-4.2-*`, including browser JSON, responsive screenshots and a synthetic estimate PDF. The in-app browser connection was unavailable, so local standalone Playwright was used. Deployment and live header verification are recorded with release evidence.
