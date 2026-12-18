> **Historical.** This report covers the first version of the site. For current coverage see `tests/site.spec.ts` and the README.

GATE: ERROR — the optional design skill gate requires Node 22+ built-in WebSocket; this environment has Node 20.20.2. Its consistency/layout browser checks and copy extraction did not run. It reported no failures in the portions it ran, but that is not a gate pass. The instruction to not rerun after a tooling error was followed. Playwright and axe provide the independent browser verification below.

# QA report

## Implementation review

The site follows the supplied corporate technology brief and brand direction. The brief's navigation behavior, carousels, section sequence, original globe and server-side form take precedence over conflicting generic design-skill recipes. Layouts grow with content on mobile, rather than forcing content into fixed-height sections. Native mobile scrolling is preserved.

Two visual refinement passes were completed: first checking layout, type and component spacing across desktop/tablet/mobile; then checking fully loaded photography, controls, text contrast, reduced motion and keyboard behavior. The final optimization pass defers inactive hero imagery and keeps initial headline rendering independent of animation initialization.

## Automated verification

- Production build: passed with strict TypeScript and all application routes compiled.
- ESLint and standalone TypeScript checks: passed.
- Playwright: **21 tests passed**, including **320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 and 2560px**.
- Horizontal overflow: none detected at those widths. Hidden carousel panels are excluded from visible-element bounds checks.
- Mobile menu: native modal focus containment, Escape close, focus restoration, link navigation and body scroll restoration passed.
- Carousel: previous/next, three slides, pagination, pause/play, autoplay and real touch-event swipe passed. Reduced-motion navigation uses zero-duration Swiper transitions to avoid a stalled transition state.
- Header: initial homepage hidden state, reveal near the hero boundary and hide on return passed.
- Services and ecosystem: touch controls, keyboard tab navigation, visible information panels and static mobile globe passed.
- Desktop: project numbering/scroll state and globe controls passed without captured application or console errors.
- Contact: field validation/focus, invalid JSON data handling, honeypot rejection, foreign-origin rejection and unconfigured-delivery feedback passed. Actual external email delivery is not configured and was not claimed as tested.
- Routes: all static/internal pages returned 200; unknown pages returned 404. Development concept studies are labeled and noindex; normal production hides them.
- Axe WCAG A/AA scans: **zero violations** on the homepage at 1440/390px, contact at 390px, services at 320px and ecosystem at 1440px. This automated result is not a complete manual accessibility certification.

## Evidence

- `docs/screenshots/home-*.png`: all requested widths; full-page desktop, tablet and phone captures.
- `docs/screenshots/review-desktop.png` and `review-mobile.png`: complete page with reference images decoded.
- Separate service, ecosystem, portfolio, concept-detail and contact captures.
- `docs/references/`: screenshots and results from the two live reference sites.
- `docs/audits/accessibility.json`: axe results.
- `docs/audits/lighthouse-*.html` / `.json` and `summary.json`: measured production audits, with environment-sensitive timing.

## Latest scope and typography update

The user narrowed the current work to the homepage and specified Satoshi only. Internal routes are retained from the earlier implementation and are not the focus of further design work. The homepage now uses one self-hosted Satoshi variable font with the exact approved desktop/mobile type scale. Homepage layout and interaction tests were rerun after this change. The optional design gate is still unavailable on Node 20 and was not rerun.

## Production audit notes

The production preview is deliberately noindex until the canonical domain and final approved content are supplied, so its SEO score is reduced by the crawlability check. Do not remove this protection just to improve a preview audit score. Lighthouse results are lab measurements on the local Windows machine; deployed CDN behavior and field INP require separate measurement. See the saved audit reports for actual numbers, rather than treating the brief's targets as achieved.

## Remaining launch inputs

Official vector logo, company photography, approved clients and metrics, real case-study materials, the Muscat Hills testimonial, verified contact/social details, approved legal text, canonical origin and a working enquiry delivery provider. See `CONTENT-AND-ASSETS.md`.

The design-skill checker was unavailable on Node 20. Cross-browser testing in real Safari/iOS and Android hardware, geographic network testing, a complete manual screen-reader review, and field INP have not been performed. Automated checks used the installed Chrome channel. Count-up metrics and logo/testimonial carousels are approval-gated and were not exercised with real company data because no approved data was supplied.
