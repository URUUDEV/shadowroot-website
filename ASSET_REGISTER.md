# Asset register

Reviewed 7 December 2026. Original image bytes are preserved; see `docs/original-asset-integrity.json` (21 original assets checked). `docs/asset-register.json` records identifiers, source, owner, licence context, publication basis, intended use, dimensions, hashes, visual classification and review status.

| File | Audit classification | Export | Treatment |
| --- | --- | --- | --- |
| architecture.webp | REQUIRES REPLACEMENT | Source only | Original retained. Replaced in current public compositions; excluded from the public export when unused. |
| brand-sculpture.webp | REQUIRES VISUAL ADAPTATION | Used | Original retained. Non-destructive CSS grading aligns Shadowroot-owned decorative art to the cyan environment. |
| controlled-intelligence.webp | REQUIRES VISUAL ADAPTATION | Used | Original retained. Non-destructive CSS grading aligns Shadowroot-owned decorative art to the cyan environment. |
| engineering-systems.webp | REQUIRES VISUAL ADAPTATION | Used | Original retained. Non-destructive CSS grading aligns Shadowroot-owned decorative art to the cyan environment. |
| favicon.svg | REQUIRES REPLACEMENT | Source only | Original retained. Replaced in current public compositions; excluded from the public export when unused. |
| icon-automation.svg | APPROVED | Used | Integrated with the shared frame and semantic theme. |
| icon-business-email.svg | APPROVED | Source only | Integrated with the shared frame and semantic theme. |
| icon-development.svg | APPROVED | Used | Integrated with the shared frame and semantic theme. |
| icon-hosting.svg | APPROVED | Used | Integrated with the shared frame and semantic theme. |
| icon-security.svg | APPROVED | Used | Integrated with the shared frame and semantic theme. |
| learning-path.svg | REQUIRES VISUAL ADAPTATION | Used | Original retained. Non-destructive CSS grading aligns Shadowroot-owned decorative art to the cyan environment. |
| root-system.svg | REQUIRES VISUAL ADAPTATION | Used | Original retained. Non-destructive CSS grading aligns Shadowroot-owned decorative art to the cyan environment. |
| security-boundaries.webp | REQUIRES VISUAL ADAPTATION | Used | Original retained. Non-destructive CSS grading aligns Shadowroot-owned decorative art to the cyan environment. |
| shadowroot-emblem-ui.webp | APPROVED | Used | Integrated with the shared frame and semantic theme. |
| shadowroot-emblem.png | REQUIRES OPTIMIZATION | Used | Original retained. Optimized display variants are used without changing brand or product colours. |
| shadowroot-favicon.png | APPROVED | Used | Integrated with the shared frame and semantic theme. |
| shadowroot-wordmark-ui.webp | APPROVED | Used | Integrated with the shared frame and semantic theme. |
| shadowroot-wordmark.png | REQUIRES OPTIMIZATION | Source only | Original retained. Optimized display variants are used without changing brand or product colours. |
| social-share.jpg | REQUIRES REPLACEMENT | Source only | Original retained. Replaced in current public compositions; excluded from the public export when unused. |
| social-v3.png | APPROVED | Used | Integrated with the shared frame and semantic theme. |
| social-v3.svg | APPROVED | Source only | Integrated with the shared frame and semantic theme. |
| studio-concept.webp | REQUIRES REPLACEMENT | Source only | Original retained. Replaced in current public compositions; excluded from the public export when unused. |
| system-architecture.svg | APPROVED | Used | Integrated with the shared frame and semantic theme. |
| virtual-ink-brand.png | REQUIRES OPTIMIZATION | Source only | Original retained. Optimized display variants are used without changing brand or product colours. |
| virtual-ink-brand.webp | APPROVED | Used | Integrated with the shared frame and semantic theme. |
| virtual-ink-experience.png | REQUIRES OPTIMIZATION | Source only | Original retained. Optimized display variants are used without changing brand or product colours. |
| virtual-ink-experience.webp | APPROVED | Used | Integrated with the shared frame and semantic theme. |

## Version 3.4 additions

| File | Source | Export | Treatment |
| --- | --- | --- | --- |
| cloud-foundations.svg | Original artwork for this refresh | Used | Graphite modules and cyan connections; decorative concept, not a product screenshot. |
| strategy-pathways.svg | Original artwork for this refresh | Used | Graphite decision planes and cyan path; decorative concept, not client results. |
| manrope-variable.ttf | Google Fonts / Manrope project | Historical | Replaced by Ubuntu Sans in 3.8; no longer preloaded or included in public output. |
| manrope-license.txt | Manrope OFL licence, preserved verbatim | Historical | Kept with original source font. |
| ubuntu-sans-latin.woff2 / ubuntu-sans-latin-ext.woff2 | Google Fonts / Canonical Ubuntu Sans | Used | Unmodified Google Fonts WOFF2 subsets, variable weight 100–800. Self-hosted; 86,552 bytes combined. |
| ubuntu-sans-license.txt | Ubuntu Font Licence 1.0 | Used | Preserved verbatim and distributed with the font files. |
| sankofa-display-latin.woff2 / sankofa-display-latin-ext.woff2 | Batsirai Madzonga / Sankofa Display project, Google Fonts | Used | Unmodified WOFF2 subsets, weight 400. Short hero accent; 117,952 bytes combined. |
| sankofa-display-license.txt | Sankofa Display SIL OFL 1.1 | Used | Preserved verbatim and distributed with the font files. |

Virtual Ink preview modes crop the existing image at presentation time; its source bytes and colours are unchanged. A full-size view preserves access to the complete board.

## Pending and excluded material

Version 3.9 adds `assets/cinematic-grain.svg`, an original 316-byte static SVG texture, used by the homepage background. The root-light overlay reuses six path geometries from `root-system.svg` at build time; that original source asset is unchanged. The haze, light shaft, vignette, rim and floor are original CSS layers. This phase adds no stock media, video background, WebGL shader, remote asset request or third-party runtime.

Version 3.5 adds `assets/react-bits-license.txt`, preserved from the pinned React Bits source and distributed with the site. The integrated motion/surface adaptations retain copyright headers and provenance in `docs/REACT-BITS.md` and `docs/react-bits-provenance.json`. No source graphics were modified for this phase.

Actual product screenshots for Uruu OS, Site Guard AI and Shadowroot OS remain **PENDING VERIFICATION**. Client case studies beyond the three approved names remain **PENDING VERIFICATION**. The portrait is held pending identity/caption confirmation. No invented screenshots or results replace these gaps.

The old architecture/room imagery, old share graphic and original root favicon are retained as source history but replaced in the current visual compositions. Original client and product colours are preserved. No random internet images were downloaded. “APPROVED” describes suitability for this reviewed build; it does not assert independently verified third-party rights.

Version 4.1 adds three original vector illustrations: `studio-build-system.svg`, `academy-workbench.svg` and `studio-workflow.svg`. Source drawing code is retained in `scripts/create-vector-art.mjs`. They replace simulated workplace/person imagery in the main public scenes and are conceptual illustrations rather than evidence of real work, staff or course delivery. Editable SVGs and high-resolution PNGs are provided in the separate visual asset pack. See `docs/GRAPHICS-4.1.md` for placement and verification.
# 4.4 interface captures

Four WebP captures are used for the product showcase: `work-virtual-ink.webp`, `work-virtual-ink-studio.webp`, `work-siteguard.webp` and `work-shadowroot-os.webp`. Each is 1600 × 1000 pixels and below 200 KB; combined source size is below 400 KB. They come from the owner's current local interfaces, with sample content and development labels. Shadowroot OS uses an isolated synthetic workspace; SiteGuard's scanner is not run. Virtual Ink's studio image shows the flat layout view. These are interface previews, not evidence of production acceptance or delivered client results. URUU OS uses a typographic composition until an approved current interface capture is available. See `docs/SHOWCASE-4.4.md` for source and verification boundaries.

# Academy review documents — 4.7

- Updated `assets/shadowroot-academy-prospectus.pdf`: four-page review draft covering adult/hybrid direction, entry pathways, proposed courses and terms to confirm.
- Updated `assets/shadowroot-academy-interest-form.pdf`: two-page editable form with nine logical fields and eleven programme-choice values (help choosing plus ten outlines).
- Uses the official supplied wordmark and embedded Ubuntu typography, with a typographic layout replacing the earlier illustrative classroom photograph. Font licence files remain in assets.
- All pages were rendered and reviewed. A synthetic saved/reopened proof checked the field tree, widget values and appearances. Proof files and renders remain outside deployment.

# ROOT teaching prospectus - 4.7.1

The five-page Academy prospectus adds the original ROOT stages and six fictional TaskHub missions from the owner's Academy repository, pinned in docs/ACADEMY-ROOT.md. It retains the supplied wordmark, embedded Ubuntu font, adult/hybrid planning terms and starting monthly offer. No new photography, account functionality or personal information is added. All five pages are rendered and reviewed; the fillable interest form is unchanged.
