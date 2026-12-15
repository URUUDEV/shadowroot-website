# Shared design system

## Tokens and typography

`experience.css` is the active semantic theme. It maps the existing base variables to the version-three colours and defines shared spacing, grid, focus and motion tokens. `styles.css` and `enhancements.css` retain the established component/layout foundation; their legacy colour rules are overridden by the current theme.

`compact.css` supplies the compact composition and local font faces; `reactbits.css` follows it for decorative effects only. Version 3.8 adds `identity.css` after the component layers. Self-hosted Ubuntu Sans (variable weight 100–800) is the interface and heading family. Sankofa Display by Batsirai Madzonga supplies the short hero accent, inspired by African geometric art. Longer headings use Ubuntu Sans for clarity; Consolas/Courier remains limited to commands and secondary technical annotations. Body copy and inputs remain 16px. Smaller text is reserved for secondary labels and metadata. Original font files are served locally as WOFF2, with complete licences in `assets/ubuntu-sans-license.txt` and `assets/sankofa-display-license.txt`. Manrope is retained only as source history.

## Components

The same header, footer, service pages, content records and enquiry component serve both modes. A semantic button changes presentation without replacing the page or resetting the current inline enquiry. Native details elements provide project dossiers and curriculum expansion. Native dialogs provide the enquiry and optional terminal, with Escape dismissal, focus restoration and scroll locking.

The ecosystem diagram and list share eight public area records. On narrow screens it becomes a list; reduced-motion visitors initially get the non-animated list. The solution finder maps six objectives to existing services. The terminal renders approved records and anchors through DOM text APIs; it does not execute code.

## State language

Focus uses the shared cyan outline. Selected nodes use cyan borders and a restrained interactive surface. A small check means an area was actually explored locally, not a qualification or completed project. Course nodes describe a proposed learning path and only indicate expanded/collapsed content.

Mode and progress controls occupy a navigation row rather than covering business content. WhatsApp remains a separate conventional contact action. The footer reserves sufficient space for contact controls.

## Source locations

- Business records: `content.mjs`.
- Shared layouts and static pages: `scripts/build.mjs`.
- Mode-specific composition and public navigation records: `scripts/experience.mjs`.
- Enquiries and existing interactions: `site.js`.
- Presentation preferences, ecosystem and terminal: `experience.js`.
- Active theme and new components: `experience.css`.
- Compact composition and interactions: `compact.css`, `compact.js`.
- Shared three-stage enquiry and product preview: `scripts/enquiry.mjs`, `scripts/showcase.mjs`.
- React Bits-derived motion and surfaces: `reactbits.css`, `reactbits.js`; source and full licence: `docs/REACT-BITS.md`.
- Service comparison and shortlist: `decisions.css`, `decisions.js`, `scripts/service-decisions.mjs`. Version 3.6 loads this component layer after the motion layer. It uses the existing colour/type tokens, responsive card grids and native controls.
- Project starting points: `starters.css`, `starters.js`, `scripts/project-starting-points.mjs`. Version 3.7 adds a two-column builder, native scope checkboxes, an editable outline and an inline draft replacement panel. It uses the same visual tokens and existing enquiry dialog.
- Typography and explicit OS submission: `identity.css`, the font faces in `compact.css`, and the shared enquiry renderer. The contact page offers a link to prepare an OS enquiry. The review step explains the private workspace and shows a real reference only after server confirmation. The OS card is hidden when online sending is unavailable; WhatsApp and email remain available.
- Cinematic homepage: `scripts/cinematic.mjs`, `cinematic.css`, `cinematic.js`. Only the homepage loads the scene layer. The native button exposes its playing/paused state with `aria-pressed`; static-device policies disable it with an explanatory label. Decorative layers never intercept pointer events. No new library, tracking, storage or submission fields are introduced.

No animation or application framework was introduced. Both modes use the same generated HTML and content data.
