# Visual and interaction QA — version 3

## Review scope

The site was reviewed as a whole in Professional and Explorer presentations. Evidence includes full-page homepage, ecosystem, service, project archive, Labs/product, Academy and contact captures, plus mobile views. Original version-two media is preserved in the work backup and the earlier archive for comparison.

The latest executed functional results and local performance samples are in `verification.json`. They are browser results, not assumed passes. The full browser sweep covers every route in both modes at mobile, tablet and desktop sizes, with additional homepage widths from 320px to 1920px.

## Visual findings and decisions

- The previous light section backgrounds created unrelated visual blocks. They now transition through one graphite environment.
- Original product colours are preserved and surrounded by shared dark frames.
- Warm lifestyle/architecture imagery no longer leads the current compositions. A related technical SVG replaces it; originals are retained.
- Owned decorative art shares a restrained cyan rendering treatment. Logos and genuine product screens are excluded from this grading.
- Explorer controls initially floated over text. They now occupy a real navigation row.
- A tablet resizing check found width transitions on map buttons. Restricting transition properties resolved that layout defect.
- The mobile map is a readable list with the same areas and links; no shrunken desktop HUD is required.
- The Academy tree explains a proposed curriculum rather than displaying fictional learner achievements.
- The archive shows only approved client names and explains that fuller details await review.

## Verified behavior

Mode switching, persistence/reset, real local exploration records, eight map nodes, list/diagram alternatives, six objective mappings, the public command allowlist, safe unknown input, keyboard dismissal/focus restoration, seven enquiry stages, validation, draft review/handoff, clipboard fallback, downloads, Academy context and the existing workflow demonstration are covered by the browser harness. It also checks denied storage, reduced motion, source isolation, CSP, unsupported POST and absence of external browser requests.

## Performance interpretation

Six unthrottled local loopback Chromium samples are recorded for DOM ready, load timing and transferred resources. They are not production Core Web Vitals or a Lighthouse score. Different lazy-loading positions can change which images load initially in each presentation, so the samples are not evidence that one mode is inherently faster.

## Remaining boundaries

No independent accessibility certification, production security audit, verified email delivery, live WhatsApp account test or public deployment is claimed. Server enquiry collection is still unconfigured. Genuine screenshots and approved capability details for the other Labs projects remain pending; no fabricated replacements were introduced.

## Final executed evidence

- 23 routes in both modes; 156 responsive route/mode/width checks.
- Homepage checked at 320, 360, 390, 560, 768, 1024, 1101, 1440, 1920px.
- Local-file Home → Contact navigation also retained Explorer mode in the tested Chromium browser.
- All 21 pre-existing asset files passed the original-byte integrity comparison.
- Before: `preview-before-v2.png`. After: `preview-professional.png` and `preview-explorer.png`.

| Presentation | Local median DOM ready | Local median load |
| --- | --- | --- |
| professional | 44ms | 55ms |
| explorer | 46ms | 51ms |

These are three samples per presentation on local loopback without production-network throttling. They do not establish field Core Web Vitals or comparative production performance.


## Version 3.4 refresh — 9 December 2026

Current local UI verification passed ten check groups, including all 23 routes at four widths, both presentation modes, font loading, gallery view changes, full-size dialog focus restoration, finder-to-form context, three-stage field validation, optional answer retention, motion preferences and no-JavaScript contact. No runtime/CSP errors, missing requests or accidental submissions occurred. Homepage height changed from 10,215 to 7,537px at 1440px wide and from 13,090 to 9,862px at 390px wide.

The controlled-receiver regression passed nine groups: all four categories, exact signatures, safe errors, genuine references and duplicate retries. The fallback regression passed nine groups; download event and generated text were verified, but file persistence was blocked by the local headless environment for every tested download type. See docs/COMPACT-REFRESH.md and current verification JSON files. Earlier results above describe previous versions. Live OS delivery remains unverified.

## Version 3.5 React Bits enhancements — 9 December 2026

Eleven browser check groups passed for the integrated SpotlightCard, BlurText, ShinyText and GlareHover adaptations. All 23 routes fit at four widths; pointer lighting settles, keyboard focus remains visible, preference changes cancel motion, forced colours retain solid text, and touch/no-JavaScript retain normal navigation. The three-stage enquiry still validates and reviews normally. There were no runtime/CSP errors, external requests or accidental submissions. A separate final check confirms the sheen ends at 4,350ms and no automatic headline motion remains after five seconds. Typecheck, lint, all 22 server tests, production build and 1,544 static references passed. See docs/REACT-BITS.md for provenance, licence and evidence.

## Version 3.6 service decisions — 9 December 2026

Nine browser groups passed for the service comparison, three-choice shortlist, tab-only persistence, related-service brief editing, keyboard focus restoration, storage denial, no-JavaScript scopes and malicious/corrupt selection handling. All 24 routes fit at four widths. The mobile contact action carries the shortlist into the brief. A controlled receiver accepted the consent-gated multi-service payload with an exact HMAC and no additional intake fields; the existing four-category and duplicate-retry regression also passed. Typecheck, lint, all 22 server tests, build and 1,746 local references passed. Current screenshots are decisions-comparison-desktop.png, decisions-comparison-mobile.png and decisions-service-mobile.png. Live OS delivery is a separate check.

## Version 3.7 project starting points — 9 December 2026

Seven browser groups passed for five project directions, editable scope ideas, safe public links, clipboard fallback, protected draft replacement, contact/type retention, genuine controlled submission, malicious/duplicate scope rejection, mobile handoff and storage/no-JavaScript fallbacks. Every one of the 25 routes fits at four widths. Typecheck, lint, 26 tests, production build and 1,935 static references passed. The four-category and duplicate-retry browser regression passed nine groups. See docs/PROJECT-STARTING-POINTS.md and starters-verification.json. Live OS delivery is separate from these controlled checks.
