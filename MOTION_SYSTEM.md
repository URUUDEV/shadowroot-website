# Motion system

Version 3.4 adds restrained section entrances (480ms, 14px), preview feedback (420ms) and button press feedback. `compact.js` observes only below-fold items, releases content on keyboard focus and preference changes, and skips entrance effects for reduced motion, data-saving mode and constrained devices. Original hero/network limits still apply. Content is visible by default without JavaScript. See `docs/COMPACT-REFRESH.md`.

| Token | Duration | Use |
| --- | --- | --- |
| `--motion-micro` | 160ms | Focus, hover and selection colour |
| `--motion-standard` | 280ms | Panel and connection emphasis |
| `--motion-entry` | 520ms | Available section-entry timing |
| `--motion-hero` | 900ms | Explorer headline words |

The shared easing is `cubic-bezier(.2,.7,.2,1)`. Explorer headline words enter with 0, 120 and 240ms delays. The background network uses sparse, build-generated SVG geometry, slow connection movement and subtle point opacity. These are decorative explanations, never real telemetry.

CSS/SVG was chosen over Motion, React Bits or Three.js because this static site needs neither a new framework nor a continuously rendered 3D scene. No new third-party runtime or paid API is required. The existing signature sculpture has a static asset fallback and its original restrained pointer response.

Network motion runs only in Explorer Mode while its section is in view. Page visibility pauses animations. Reduced motion, data-saving mode or a low-core device chooses static visuals. Mobile removes unnecessary diagram complexity. Width, position and layout transitions are not applied to responsive map buttons; this avoids the tablet expansion defect found during testing.

There is no scroll hijacking, audio, magnetic cursor, forced intro, fake scan progress or flashing warning. Professional Mode remains a conventional business experience.
