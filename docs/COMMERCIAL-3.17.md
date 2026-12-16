# Commercial pricing and enquiry-to-proposal release

Owner decisions on 16 December 2026 approve the supplied website packages, add-ons and payment schedules. The complete initial quotation is K500–K20,000 across services, selected first-period recurring charges, custom costs and configured tax. Later renewals are disclosed separately. Website packages begin at K1,000; no K500 website package is advertised because its scope has not been supplied. Enterprise is K15,000–K20,000. Domain registration remains unpriced until confirmed. The owner also replaces previous Academy pilot fees with a membership offer from K99/month, and approves assessment/managed cybersecurity starting offers with written authorisation and scope requirements.

## Public website

`/pricing`, `/quote` and `/payment-plans` extend the existing site. Pricing is linked from navigation, the homepage, Services and individual service pages. The eight-step estimate selects a category, package, requirements, additions, base budget, payment preference, review and enquiry handoff. A persistent desktop summary shows the initial total, first payment, remaining balance and instalments; small screens show it in normal flow. Monthly/annual equivalents are comparisons without an implied discount. Expandable cards and the Basic comparison explain scope boundaries.

The calculator includes selected first billing periods and separates later renewal rates. Unpriced domain expenses and taxes are explicitly pending. Final administrators must confirm every included charge within the cap. Full, 50/50, 40/30/30 from K3,000, and 40/20/20/20 from K5,000 use integer ngwee, with the final instalment absorbing rounding. Extended terms require administrator approval and a signed agreement.

The estimate is indicative. Its text is added to the existing enquiry message; customer answers are preserved and consent must be reviewed again. If the optional-context field cannot fit both existing answers and the estimate, the site preserves the answers and explains how to copy the estimate. No new public payload keys, submission types, tenant IDs, upstream paths or credentials are introduced. Browser-edited estimates cannot determine an official OS quotation.

Academy’s two-page prospectus and eight-field two-page interest form are refreshed; all four pages were rendered and inspected and a saved field-value proof was checked. Interest registration remains separate from paid enrolment, course availability and accreditation claims.

## Shadowroot OS

The existing inbox keeps assignment and follow-up. Only active owner/admin members can mutate enquiries or act as handlers. The new proposal page shows the original untrusted enquiry and prepares package scope, quantities, additions, custom/domain charges, exclusions, tax, discount, expiry and terms. The server recalculates every saved revision against its managed catalogue, never a browser total.

Draft → Submitted → Under Review → Approved → Issued records the internal preparation workflow; rejection, expiry and cancellation are supported. Issued is an internal record, not an outbound email or client acceptance. Revisions create immutable snapshots and clear approval. Stale revisions/status decisions are rejected. Enquiry-row locks serialize concurrent proposal changes. Approval/issuance requires an active customer enquiry, an assigned active administrator, resolved third-party costs, a future expiry and the tenant’s privileged MFA policy. Audit metadata excludes free-text scope and visitor contact details. Commercial API failures redact database error details from logs.

Three new tables have forced, tenant-and-admin row-level security. Cross-tenant foreign keys are constrained. Runtime roles cannot update/delete version snapshots; workers have no commercial-table grants. API mutations require bounded same-origin JSON and existing session/RBAC checks.

The catalogue editor stores validated package/category/range/visibility/add-on/payment-policy records centrally for internal proposals. Discounts, expiry, taxes and custom pricing are controlled per proposal. Catalogue edits require MFA and optimistic version checks. Existing snapshots retain their original prices. Public pricing uses a reviewed export of that catalogue; editing OS does **not** automatically publish website prices. The initial website and OS catalogue snapshots match. Publication of later exports is a separate reviewed site build.

## Verification and release boundary

Website: typecheck, lint, 28 tests, build and local-reference checks pass. Browser checks cover 12 route/width combinations, equivalent-rate display, eight-step scope/payment configuration, estimate transfer, mocked submission receipt and the combined cap. Four reduced-motion desktop axe scans found zero violations. OS: typecheck, lint, 39 unit tests, 29 PostgreSQL integration tests and production builds pass. Integration tests cover money, eligibility, rounding, immutable history, optimistic concurrency, tenant isolation, MFA and unresolved/expired approval. A synthetic local React fixture exercises saving, approval, revision clearing and catalogue editing at mobile/desktop sizes; two component axe scans found zero violations. These are not complete WCAG certification or a live production-login test. No live customer enquiry or payment was created.

OS migration `0012_commercial_proposals.sql` is additive and tested on isolated PostgreSQL. It has **not** been applied to an existing environment. OS deployment remains pending explicit migration/release approval under the supplied brief. Existing coordination documents and unrelated local changes are preserved.

Client acceptance, agreements, invoices, payment verification, a client billing portal, reminders and provider integrations remain the subsequent billing phase. No payment processing, customer notification or automatic service suspension is activated by this release.
