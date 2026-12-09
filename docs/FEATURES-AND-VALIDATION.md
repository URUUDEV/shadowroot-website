> Historical version-two foundation record. Current version-three decisions and evidence are in the root design/art-direction documents, PROJECT_STATUS.md and verification.json.

# Features, checks and known limitations

## Feature register

| Area | Delivered behavior |
| --- | --- |
| Navigation | Desktop Services panel, active page links, compact mobile menu, Escape and focus management |
| Services | Five meaningful detail pages plus a service overview |
| Solution finder | Six deterministic objective-to-service mappings with contextual links and enquiry selection |
| Work | Owner-approved client names only; deeper details held for review |
| Labs | Four development-stage product pages; supplied Virtual Ink visuals integrated |
| Academy | Proposed programme direction, curriculum, FAQ and interest enquiry |
| Discovery | Five steps, progress, per-step validation, back navigation and review |
| Handoff | Encoded WhatsApp/email drafts, draft reference, download and clipboard fallback |
| Trust | Public principles, privacy information and a responsible-disclosure contact route |
| Operations | Dependency-free runtime, route build, public-only export and preview security headers |

## Executed checks

`npm run build` generated all 22 pages and `dist/`. `npm run check` checks JavaScript and all generated route/asset/anchor references, unique titles/IDs and single H1 headings, contact destinations, external link isolation, safe text output and content eligibility boundaries.

The external work-directory browser harness uses an existing installed Chromium test runtime. It checked all 22 routes at 390px and 1440px, and the homepage at 320, 360, 390, 560, 768, 1024, 1440 and 1920px. It verified six finder mappings, required/whitespace/email validation, contextual Academy enquiries, project review and back navigation, text escaping, encoded drafts, downloads, menu behavior, focus restoration, reduced motion, the workflow demonstration and private-source blocking. No real enquiry was sent.

See `verification.json` for the latest actual result. Screenshots were visually reviewed. Capture preparation loads and decodes lazy artwork, returns to the top and removes focus so full-page captures include the actual media and correctly positioned sticky navigation.

## Scope of assurance

The checks are local Chromium functional checks. They do not constitute a WCAG conformance certification, independent penetration test, device-lab test, verified production email delivery, live WhatsApp account verification or field Core Web Vitals measurement. No unexecuted production checks are represented as passed.

## Known limitations and next work

1. Public deployment and final domain are not configured. Canonical URLs and sitemap need `SITE_URL`.
2. Version 3.2 implements the owner-provided OS intake contract on the public website. It is tested against a controlled receiver and awaits real server configuration; see INTEGRATION.md. Automated email acknowledgements and analytics are not configured.
3. Client names have permission; case-study scope, media and outcomes still need approval.
4. Product capabilities and release availability require product review.
5. Academy dates, fees and instructor details remain unconfirmed. Interest registration is not paid enrolment.
6. The current website privacy information must be reviewed against the final hosting/integration setup.
7. The body of the brief remains only in page memory until the visitor chooses a handoff. Reloading the page discards it.

No known blocking defect remained in the executed functional journeys at handover. The async clipboard handler stores its button reference before awaiting so both success and denial can update the interface safely.
