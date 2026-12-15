# Motion system

## Cinematic homepage — version 3.9

The owner requested a cinematic motion treatment on 15 December 2026. The homepage now adds a continuous, user-controllable scene in both presentation modes. It uses the existing sculpture with six light traces taken from that asset's own root geometry, layered cyan/warm light, a static fine grain and restrained depth. The opening is a single 1.8-second sculpture arrival with staggered headline emphasis; content and actions remain available throughout. There is no loading overlay, video download, audio or scroll interception.

`cinematic.js` owns homepage headline motion so the older React Bits/Explorer headline entrances do not compete. The scene has a visible pause/play control: centered in the desktop hero footer and near the top of the mobile hero. It pauses existing hero CSS animation as well as the new native animation tracks. Background motion also suspends off-screen, when the document is hidden, during print and behind the enquiry dialog or mobile menu. Returning resumes the ambient tracks without replaying the opening. A user pause lasts for the current page; it is not stored or transmitted.

Reduced-motion preferences, data saving, fewer than four reported CPU cores or unavailable native animation support choose the still scene. Mobile/touch layouts use at most five ambient tracks and three root signals, with no grain, floor grid, pointer parallax or scroll parallax. Desktop pointer movement is bounded to 10px horizontally and 7px vertically; scroll depth is bounded to 18px. Pointer/scroll updates are event-driven, with no perpetual JavaScript render loop. Native animation runs only while the scene is active.

The 3.9 ambient scene intentionally replaces the previous bounded hero-motion treatment following the owner's explicit request. Other page entrances and micro-interactions retain their existing controls and timing. The glow and connection paths are decorative artwork, not monitoring or security telemetry.

## Earlier layers and other pages

Version 3.4 adds restrained section entrances (480ms, 14px), preview feedback (420ms) and button press feedback. `compact.js` observes only below-fold items, releases content on keyboard focus and preference changes, and skips entrance effects for reduced motion, data-saving mode and constrained devices. The cinematic homepage exception above now owns hero motion; other layers retain their limits. Content is visible by default without JavaScript. See `docs/COMPACT-REFRESH.md`.

| Token | Duration | Use |
| --- | --- | --- |
| `--motion-micro` | 160ms | Focus, hover and selection colour |
| `--motion-standard` | 280ms | Panel and connection emphasis |
| `--motion-entry` | 520ms | Available section-entry timing |
| `--motion-hero` | 900ms | Explorer headline words |

The shared easing is `cubic-bezier(.2,.7,.2,1)`. Explorer headline words enter with 0, 120 and 240ms delays. The background network uses sparse, build-generated SVG geometry, slow connection movement and subtle point opacity. These are decorative explanations, never real telemetry.

Version 3.5 adapts selected React Bits kernels using native CSS and browser animation APIs. SpotlightCard adds event-driven card lighting, BlurText supplies a single soft headline entrance, ShinyText adds two restrained sheen passes, and GlareHover adds a single pointer-entry pass over supplied media. The source snapshot and full licence are recorded in docs/REACT-BITS.md. The site keeps its existing static architecture. No new third-party runtime or paid API is required. The existing signature sculpture has a static asset fallback and its original restrained pointer response.

Network motion runs only in Explorer Mode while its section is in view. Page visibility pauses animations. Reduced motion, data-saving mode or a low-core device chooses static visuals. Mobile removes unnecessary diagram complexity. Width, position and layout transitions are not applied to responsive map buttons; this avoids the tablet expansion defect found during testing.

There is no scroll hijacking, audio, magnetic cursor, forced intro, fake scan progress or flashing warning. Professional Mode remains a conventional business experience.
