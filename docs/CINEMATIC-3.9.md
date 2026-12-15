# Cinematic homepage — version 3.9

15 December 2026. The owner requested a cinematic background and motion build after the 3.8 type refresh.

## Scene and opening

The existing root sculpture remains the focal point. New layers add cyan and warm light, depth, a faint static grain, floor geometry and a directional light shaft. Six light paths are drawn from the source artwork's own root geometry. The source image, supplied logo, typography and product artwork stay unchanged. These are decorative connections, not live telemetry.

The opening uses native browser animation: the sculpture arrives over 1.8 seconds while the three headline words settle in sequence. No content is hidden behind an intro or loader. Buttons and navigation remain available. Existing homepage headline animations are skipped to keep one owner for this sequence; the other React Bits adaptations remain intact.

## Motion controls and performance boundaries

The visible pause/play button controls all hero animation. Off-screen, hidden-document, modal/menu and print states suspend background motion. Reduced motion, data saving, a reported CPU count below four or unavailable native animation support use the still scene. No preference is stored or transmitted. Without JavaScript, the original content and still artwork remain visible.

Desktop parallax is limited to 10px/7px of pointer depth and 18px of scroll depth. Updates occur on input, rather than through a permanent JavaScript animation loop. The browser manages the ambient animation tracks. Mobile/touch uses at most five tracks, three light traces and no grain, floor or parallax. This release adds small local CSS/JS files and a 316-byte texture rather than a video background, graphics framework or new runtime dependency.

## Verification

The release gate runs typecheck, lint, all 26 existing tests, production build and validation of 25 pages. The browser scene regression checks actual moving light, pause/play, preservation across presentation-mode changes, dialog/off-screen suspension, reduced-motion changes, visibility events, mobile complexity, data-saving behavior, no-JavaScript fallback and responsive layouts. The checked widths are 320, 768, 1024 and 1440 pixels. Browser checks and preview recording use a local server with online submissions disabled; no live OS record is created by these checks.

The scene changes no intake route, payload, signing, secret, database, consent, receipt or retry behavior. Website 3.7's live intake test and owner confirmation remain separate historical evidence. An additional live submission is not required by this presentation change.
