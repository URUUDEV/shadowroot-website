# React Bits integration — version 3.5

The owner requested enhancements from [React Bits](https://reactbits.dev/llms.txt). Selected kernels are adapted to the existing static HTML/CSS/JavaScript website. These are application-specific adaptations, not unchanged React components or a React framework migration. No runtime package or external browser service was added.

## Effects and placement

| React Bits source | Website placement | Adaptation |
| --- | --- | --- |
| SpotlightCard | Service cards, solution finder result and experience preferences | Retains the smoothstep/Gaussian light falloff, eased position/presence and masked edge treatment. Pointer handling is scoped to each surface and stops when settled, off screen, hidden or disabled. |
| BlurText | Existing hero word spans and other page mastheads | Uses the default three-step blur/opacity/translation shape and word stagger through Web Animations. Runs once, with the original semantic heading and text retained. |
| ShinyText | The hero's Evolve accent | Retains gamma-correct colour interpolation and a smoothstep sheen band. Two 1.8-second passes finish within 4.35 seconds including their initial delay. A solid clipped base colour keeps every letter visible throughout. |
| GlareHover | Virtual Ink preview image viewport | Retains a non-interactive isolated glare layer; a single soft sweep runs on mouse entry. Supplied source imagery is unchanged. |

## Source and licence

Upstream is [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits), snapshot `c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3` (verified before fetching). Exact source paths and SHA-256 values are recorded in [react-bits-provenance.json](react-bits-provenance.json).

Copyright (c) 2026 David Haz. The complete **MIT + Commons Clause License Condition v1.0** is retained at `assets/react-bits-license.txt` and distributed with the website. Upstream permits integration in applications/websites/products and restricts standalone component/tool redistribution. The adaptations here form part of the Shadowroot website. Component headers retain attribution.

## Accessibility and performance

The original heading content, link semantics, focus outlines, card targets and three-stage enquiry remain. Decorative spans are aria-hidden and pointer-events:none. No text splitting, duplicated accessible names, fake metrics or simulated security status is introduced.

Reduced motion, touch/coarse pointers, data-saving mode and constrained devices skip pointer sweeps. Motion settings are observed dynamically; changing preferences cancels active animation. Visibility/pagehide/print handling stops animations and card frames. Highlighting for keyboard focus is static. No-JavaScript and forced-colour presentations retain legible content and working navigation. There is no scroll interception or continuous canvas/WebGL render loop.

The frozen website/OS intake contract is unchanged. Integration secrets, live OS activation and Antigravity's receiver work are outside this visual change.

## Verification

Run `npm run verify:release` for typecheck, lint, 22 server/route tests, production build and static checks. Browser verification covers actual pointer lighting and settling, bounded headline/sheens, preference cancellation, media sweeps, accessible keyboard targets, both presentation modes, touch/no-JavaScript fallbacks, retained compact page heights and the existing enquiry pipeline. Current results are recorded in `reactbits-ui-verification.json` after execution; screenshots beginning `reactbits-` are local evidence and excluded from deployment uploads.

Executed 9 December 2026: the full release gate passed, including 23 generated pages and 1,544 local references. All eleven browser check groups passed, including every route at 320/768/1024/1440px, with no runtime/CSP errors or external requests. Homepage heights remain 7,537px at 1440px wide and 9,862px at 390px wide. A separate final motion-budget check confirmed a 4,350ms sheen end time, no running headline animations after five seconds, and a solid text fallback. These are local browser results, not production field performance or live OS-delivery verification.

## Pill navigation — 3.10

The shared header now adapts Pill Nav rising fill and rolling label faces to existing links and native disclosure, with decorative duplicate text hidden from assistive technology. Reduced motion uses instant states. No React runtime was introduced. The current source snapshot and hashes are in `pill-nav-provenance.json`; release details and browser evidence are in `ATMOSPHERE-3.10.md` and `atmosphere-3.10-verification.json`.
