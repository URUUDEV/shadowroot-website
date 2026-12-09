# Shared design system

## Tokens and typography

`experience.css` is the active semantic theme. It maps the existing base variables to the version-three colours and defines shared spacing, grid, focus and motion tokens. `styles.css` and `enhancements.css` retain the established component/layout foundation; their legacy colour rules are overridden by the current theme.

Arial/Helvetica is the interface and body family; Georgia supplies editorial emphasis; Consolas/Courier is limited to commands and secondary technical annotations. Body copy is 16px or larger. Functional labels are normally at least 14px. Smaller text is reserved for secondary identifiers, metadata or artwork already present in genuine concept screens.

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

No animation or application framework was introduced. Both modes use the same generated HTML and content data.
