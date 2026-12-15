# Typography and Shadowroot OS submission — version 3.8

15 December 2026. This phase makes online submission explicit and adds a contemporary African-inspired type accent while preserving the compact graphite/cyan composition.

## Visitor behavior

The contact page offers **Submit to Shadowroot OS**, WhatsApp and email. The OS link opens the existing shared enquiry form. Its review stage explains that Shadowroot OS is the private enquiry workspace for team review, requires no visitor account and returns a reference only after the server confirms a saved enquiry. Consent, loading, validation, retry and success states remain accessible. An unavailable or unknown online sender hides the OS submission card and retains manual sending options. No new request fields, tenant selection, database connection or browser secrets are introduced.

## Typography and provenance

Ubuntu Sans handles copy, controls and longer headings. Sankofa Display supplies the short hero emphasis. Its geometric letterforms are decorative; longer business headings stay readily readable. The existing logo and supplied product images are unchanged. Original geometric ticks and a restrained warm metallic accent complement the existing identity without claiming to reproduce any traditional symbol.

- Sankofa Display: [designer's project](https://github.com/batsimadz/Sankofa-Display), [Google Fonts description](https://github.com/google/fonts/blob/main/ofl/sankofadisplay/DESCRIPTION.en_us.html), designer Batsirai Madzonga, SIL Open Font License 1.1.
- Ubuntu Sans: [Canonical source](https://github.com/canonical/Ubuntu-Sans-fonts), Ubuntu Font Licence 1.0.
- Unmodified Latin and extended Latin WOFF2 files are hosted locally; no visitor request goes to Google Fonts. The complete licences ship in assets/. Primary Latin files total 84,132 bytes; all four subsets total 204,504 bytes. Font display uses swap and system fallbacks. Extended subsets load only when their character ranges are needed.

## Verification scope

The release gate runs typecheck, lint, 26 tests, production build and static validation. The controlled browser regression verifies all four enquiry categories and the signed request/receipt/retry flow against a local receiver. Visual checks cover all 25 routes at 320, 768, 1024 and 1440 pixels, both modes, self-hosted font loading, the OS entry point, consent and manual fallback. These checks create no live OS enquiry. The separately recorded live test and owner confirmation belong to the preceding version 3.7 deployment.

## Suggested next phase

Coordinate OS enquiry triage: named ownership, review statuses and an agreed response process. Then consider an optional receipt email with approved sender configuration and delivery tracking. Replace pending product imagery and case-study scope only when the owner supplies approved assets and details. None of these later capabilities is claimed by this release.
