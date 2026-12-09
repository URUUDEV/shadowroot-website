# Layout and spacing system

Version 3.4 adds the final `compact.css` composition layer: section spacing scales from 52–88px on larger screens and uses 42px on phones; mobile gutters are 22px. The header is 76/72/68px across desktop/tablet/mobile. Service cards use shorter content-driven heights. Mobile process cards use two explicit minmax columns with full-width text inside each card to prevent narrow-screen overflow. The full-page enquiry stacks on tablets and phones. See `docs/COMPACT-REFRESH.md`.

The shared shell is 1440px including gutters, with approximately 1280px of content at its maximum width. All major sections align to the same fluid gutter token, bounded by 24px and 80px. Existing editorial splits and grouped service columns retain these alignment lines.

New ecosystem and preferences compositions use the shared column token directly:

- Desktop: twelve columns; ecosystem diagram spans seven and its detail panel five; preference sections use two six-column areas.
- Tablet up to 1100px: eight columns; the map and detail occupy full rows; preference panels use four columns until the narrower stacking breakpoint.
- Mobile up to 560px: four columns; complex compositions occupy a full row and map controls become an ordinary list.

The existing service grid is expressed in grouped subdivisions; its desktop half-width and third-width panels align with the broader shell. It is not forced into the decorative network's coordinates.

Spacing tokens use 8px increments: 8, 16, 24, 32, 40, 48, 64 and 96px. The new diagram, preference, terminal and capstone panels use these tokens. Header heights and established editorial typography are deliberate retained exceptions.

Background grids use consistent 64px, 56px and 48px intervals at desktop, tablet and mobile sizes. Their low opacity and section fades keep them subordinate to text. Responsive changes are not animated through intermediate widths; transitions are limited to colour, opacity and appropriate visual states.
