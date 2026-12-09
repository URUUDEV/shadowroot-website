# Editable project starting points — version 3.7

Prepared 9 December 2026. This phase helps visitors turn a broad idea into an editable enquiry outline.

## Visitor experience

- `/start-a-project/ideas/` presents five directions drawn from the existing service scope: Business website, Business application, Workflow automation, Cloud essentials and Discovery & roadmap.
- Each direction offers four selectable scope ideas, its related service areas and a live text outline. These are discussion outlines, with deliverables, costs and timing agreed in a proposal.
- Visitors can apply an outline to the existing enquiry dialog, open a separate enquiry tab or copy a link containing only allowlisted starter/scope identifiers. Clipboard denial exposes a selectable link. No visitor answers or contact details enter a share link.
- The mobile action follows the active starting point and selected scope ideas. A compact chooser is also available inside the first enquiry stage.
- A fresh brief accepts the outline directly. Existing project text or service choices trigger an inline review with Apply outline / Keep my draft. Applying a replacement changes the project subject, objective, scope ideas and service context; contact details, enquiry type and other context are preserved. Contact consent is reset for review. An unchanged starter outline can be switched directly, while manual edits remain protected.
- Starting points and scope choices are kept in page memory only. No draft or contact data is written to browser storage. Session-only public service shortlists from version 3.6 remain independent.
- No JavaScript retains five readable outlines and ordinary contact links. The enquiry builder remains usable when browser storage is denied.

## Integration and content boundaries

The frozen intake schema, signing headers and server controls are unchanged. The starting point is described inside the existing message text, alongside the existing primary/related service context. No starter, scope, template or tenantId field is forwarded. API sourcePath remains a pathname without query data.

The outlines use existing public service offerings. They do not invent prices, dates, completed projects, regulated security availability or product functionality. No additional service or external AI runtime is called by the builder. The usual consent, validation, anti-spam, rate limits, receipt and error handling apply.

## Source locations

- `project-starters.mjs`: public starting point records and strict option resolution.
- `scripts/project-starting-points.mjs`: page, scope controls and in-form chooser markup.
- `starters.js`, `starters.css`: selection, outline preview, public links and responsive styling.
- `site.js`, `scripts/enquiry.mjs`: protected draft replacement and enquiry handoff.
- `tests/starters.test.mjs`: registry bounds, defaults/empty selection, rejected inputs and message size checks.

## Verification

The new flow passed seven browser check groups with one real signed submission to a controlled local receiver, every starting point deep link, explicit empty scopes, malicious/duplicate identifiers, draft preservation, consent, contact/type retention, clipboard denial, mobile handoff, both presentation modes, denied storage and no-JavaScript content. All 25 routes were checked at 320/768/1024/1440px, with no runtime/CSP errors or external browser requests. See `starters-verification.json` and `starters-builder-desktop.png` / `starters-builder-mobile.png`.

Controlled-receiver acceptance does not establish live OS delivery. The public deployment and CI are verified separately during release. Screenshots and local verification JSON are excluded from Vercel uploads.

The final release gate passed typecheck, lint, 26 server/model tests, the production build and 1,935 local references. The existing four-category browser regression also passed all nine groups, including its safe failure/duplicate retry sequence (five controlled records and six signed requests).
