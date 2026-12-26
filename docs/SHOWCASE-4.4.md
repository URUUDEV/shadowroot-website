# 4.4 — product showcase and service pages

## Outcome and scope

Help Zambian small and growing businesses understand the product work and choose an appropriate service. Retain the open charcoal/sage design, restrained depth and existing navigation. This release changes public content, screenshots and layout. It does not change product authentication, OS database configuration, payments or the signed enquiry API.

Acceptance criteria: four clearly identified product stories; development/sample labels on interface previews; approved client names without invented scope/results; five service pages with scoped delivery steps, catalogue-backed price links and related product examples; functioning quote/enquiry entry points; keyboard skip navigation; responsive layouts and reduced-motion support. The source screenshot budget is at most 200 KB per WebP and 400 KB combined. Assets are self-hosted and larger screens are loaded responsively.

## Source and asset provenance

- Virtual Ink: current local worktree, including existing uncommitted changes, rather than the older supplied concept board. The catalogue/home and flat design-studio layout are interface previews. Ordering, vendor verification, production proofs and payments are not established by these images. The 3D render was unavailable in the capture environment, so the functioning layout view is shown.
- SiteGuard AI: the current local entry template, rendered without importing the scanner application, opening its scan database or running a scan. The public showcase embeds an image, not an active assessment form.
- Shadowroot OS: current dashboard and shell components rendered in an isolated presentation harness with synthetic workspace data. Authentication/domain-service dependencies in the harness are fixtures; the actual OS source and its access controls remain unchanged. There are no provider bindings or live records. No auth, tenant-isolation or security-posture guarantee is inferred from a screenshot.
- URUU OS: the owner confirmed that Dube Man is its former name and supplied `https://uruu.enterprises`. Its identity and business-platform description replace the older financial-intelligence direction. The live site could not be loaded from this session, and the browser/Windows bridges were unavailable. A typographic brand composition is used rather than a fabricated interface screenshot. A current, approved URUU screen remains pending.

The original Virtual Ink design board remains available as an optional design study. Client names remain limited to Kiss Condoms, Evaregi Buildings and Prosperity Agencies, with scope, delivery status and outcomes pending review.

## Implementation boundaries

`scripts/work-showcase.mjs` renders the product stories and related-product links. `scripts/service-upgrades.mjs` uses the existing content records and approved commercial catalogue for service scopes and starting-price links. The service and Work pages remain server-rendered content with semantic anchors and details controls. No additional JavaScript controller or external embed is introduced.

`components/ContentTree.tsx` supplies appropriate responsive widths for larger interface screenshots. Its main-content renderer and the native quote page now provide a programmatic focus target, so Skip to content can move keyboard focus reliably. All prices remain indicative and subject to administrator approval; the catalogue and initial quotation limits are unchanged.

## Verification and remaining checks

The release gate runs content compilation, application/server type checks, lint, unit/contract tests, both production builds and exact static CSP checks. Browser checks cover all 28 routes, product links, quote-package selection, enquiry service context, original-board controls, keyboard skip focus, representative mobile/tablet widths and reduced-motion rendering. Automated accessibility scans and semantic checks are bounded evidence; manual screen-reader and physical-device acceptance remain unverified.

The dependency audit reported zero known vulnerabilities at the time it ran. New screenshots contain public interface content or synthetic data; no credentials, customer records or database contents were copied. Local captures and verification evidence are retained outside the repository as `outputs/Shadowroot-4.4-*` and `work/showcase-*`. Hosted deployment verification is recorded separately.

No migrations or external customer submissions are part of this release. Recovery is a rollback to the previous public website deployment; the other product repositories and their data are outside this release.
