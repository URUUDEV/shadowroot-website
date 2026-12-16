# Mobile delivery and accessible controls - 3.15

Eleven stylesheets are combined in their original cascade order and minified into site.min.css. The shared browser scripts are minified into site.min.js, preserving their initialization order. The starting-point-card script loads separately only on the ideas page. The decorative Sankofa font preload remains on the homepage and is omitted on inner pages. Font files, artwork, source styles/scripts and full licences remain. No visitor analytics, tracking, new runtime service or form storage was introduced.

esbuild 0.28.2 is pinned as a development dependency. Build generation runs before HTML is emitted and the release gate checks the generated pages. Generated minified JavaScript is excluded from source linting; editable sources remain covered. Server-only modules are never part of these bundles. Existing public source assets remain available for compatibility; the current pages reference the bundles.

## Local measurements

A mobile HTTP lab used a 390px viewport, 150ms request latency, 200,000 bytes/sec download, four-times CPU slowdown and reduced motion. The preceding committed HTML and optimized HTML were served over HTTP with shared assets. Resource counts cover CSS, JavaScript and WOFF2 fonts, not all images or HTML. Requests fell from 20 to 4 on the homepage and from 20 to 3 on tested inner pages. Decoded CSS/JS/font payload fell by about 8% on the homepage and about 22% on the tested inner pages. Page heights and measured main-heading geometry were identical.

Single-run paint timings were inconsistent, including a missing homepage sample. This release makes no claim of a consistent LCP improvement, field Core Web Vitals pass or loading-speed percentage. Request and byte reductions are the reproducible delivery findings. Raw local trials are retained outside deployment in the workspace; future field measurements remain a separate decision.

## Accessibility and behaviour

Motion controls now include their visible status in the accessible name. Shortlist controls include their visible action plus service name. Explorer's toggle has a stable accessible name, the emblem matches its visible label and the compact mobile Explorer dock has a text alternative when its visible label is hidden. These address actual automated findings rather than a visual restyling.

Representative mobile pages, Explorer mode and an open enquiry dialog are scanned with axe-core. Automated checks do not establish complete WCAG conformance; manual keyboard, motion, zoom/layout and visual review remain relevant. Targeted browser checks exercise skip navigation, mobile Escape/focus restoration, reduced motion, project scope choices, shortlist and Academy course selection. The existing enquiry error/retry/receipt regression and 75 responsive route checks run against the bundled assets without sending live OS enquiries.

No OS receiver, payload, tenant, signing key, rate limit, notification or deployment change is required. Existing intake availability is checked after publishing; no additional live enquiry is needed.
