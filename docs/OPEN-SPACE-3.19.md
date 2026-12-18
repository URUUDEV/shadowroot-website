# Open-space interface — 3.19

Owner direction: an open, spacious interface without decorative border lines, informed by web references. Research references were Instrument (https://www.instrument.com/home) and BASIC/DEPT (https://www.basicagency.com/about). These inform the editorial direction; their content, branding and artwork are not copied.

The new final stylesheet removes decorative card backgrounds, outlines, rounded panels and shadows from homepage paths, business services, pricing packages, Academy pathways/resources, quote panels, project starting points and service comparison. Section spacing and typography now carry the grouping. Navigation is quieter, resource selection uses an underline, and the quote total has greater emphasis. The existing dark cinematic atmosphere, artwork, fonts and contact routes remain.

Form controls retain a filled surface, selected states remain visible, and keyboard focus has a high-contrast outline. Functional dialogs and buttons are not globally flattened. The new style uses scoped selectors rather than a universal border reset, so print documents and interaction state remain usable.

This is presentation only: approved prices, Academy availability, signatures, form validation and OS/database state do not change. No real submissions or customer messages are created.

Verification: typecheck, lint, 30 tests, production build and the 28-page reference check pass. Local browser verification checks responsive routes, resource filters, quote sharing, print generation, enquiry handoff and mobile navigation, plus representative axe accessibility scans. The browser bridge was unavailable; a standalone local browser runner was used. Review assets are outside the repository under `outputs/Shadowroot-3.19-*`.
