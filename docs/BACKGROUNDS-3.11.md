# Wide cinematic backgrounds — 3.11

The owner requested a more noticeable cinematic background: wider imagery, gentle depth while scrolling, transitions from charcoal engineering scenes to warmer Academy scenes, and light behind graphics while text remains steady.

## Composition

Eight image-based inner-page mastheads and the homepage Academy feature now use edge-to-edge background imagery. They reuse the six optimized, provenance-recorded WebP assets from 3.10, with no additional image downloads. Images are decorative and hidden from assistive technology; visible provenance captions retain the generated illustrative status. Existing headings, text, links and forms remain semantic foreground content.

Dark graded overlays protect copy. Engineering scenes retain charcoal and cyan; Academy uses warm light and natural photo colours. On mobile, the image occupies the lower 300px of the scene, leaving the main copy against a dark field and avoiding oversized face crops. Captions and motion controls have separate reserved space. Product interface screenshots retain their readable framed layouts.

Selected expertise, work, Labs, trust, curriculum and future-learning sections receive layered background washes and edge fades. Their light moves only in response to scrolling; it has no autonomous animation loop. There is no scroll interception, forced snap or artificial delay between pages.

## Motion and fallbacks

Wide desktop images breathe slowly between 1.08 and 1.12 scale over 24 seconds, with bounded pointer and scroll translation. Text and controls remain outside the image plane. Scale padding covers the frame at the translation limits. Native animation handles ambient zoom; JavaScript updates scene variables only in response to events, using a single pending frame per visible scene. Initially offscreen scenes do not start ambient tracks.

All scenes share the existing pause preference. Offscreen, hidden-page, dialog/menu and print states suspend motion. Reduced motion, data saving and constrained devices select a still scene. Touch/mobile backgrounds use no image zoom or parallax and at most two light/haze tracks. No runtime dependency, WebGL, video, new storage or external browser request was added.

## Verification and scope

The release gate covers typecheck, lint, 26 tests, production generation and static validation. Browser evidence is in `backgrounds-3.11-verification.json`: wide image coverage, steady copy, pause/offscreen behavior, scroll-driven chapter lighting, mobile layout, reduced motion, data saving, no-JavaScript content and responsive routes.

This is a background-only release. The approved Academy fees, planning status, navigation and existing enquiry/OS contract remain. Service-price approval, negotiator implementation and PDF integration are separate pending work. No OS code, configuration or live enquiry was changed by this phase.
