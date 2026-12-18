# DevBay Technologies — Design System (MASTER)

Source of truth for the DevBay website. Derived from the **shipped CSS** and the approved brief (`docs/original-brief.txt`), then checked against the ui-ux-pro-max accessibility and touch rules. Contrast ratios were computed (WCAG 2.x relative luminance) from the token values below, not estimated.

Originally generated 2026-12-16; **revised 2026-12-17** after the homepage rebuild. The first version described the earlier site (Satoshi only, `#007f7b` teal). That is no longer what ships. If a page needs different rules, put them in `design-system/devbay/pages/<page>.md`; page files override this one.

> **Why this is not the skill's default output.** The generic recommendation for "corporate technology" was navy/blue with a serif pairing. DevBay's identity is teal on near-black, so the brand wins. The skill contributes the rules (accessibility, touch, priorities), not the palette or fonts.

---

> **Current colour and button rules (these replace older values further down).**
> - **Accent:** mint `#7ff3e6` on dark surfaces; its deep shade `#08736b` on light ones. Mint is never text on a light background.
> - **Primary button:** one style in both themes, defined in `src/app/buttons.css`: mint `#7ff3e6`, text `#03282d`, hover `#a2f8ee`, 12px radius, weight 700. Secondary buttons are outlines with the same shape.
> - **Header below 768px:** logo, theme switch and menu button only. The header is fixed, so a control pushed off its edge does not show up as page overflow; the test suite checks the controls directly.

## 1. Direction

Premium corporate technology: cinematic, spacious, oversized type, large photography, numbered sections. The homepage is a dark-led product-studio layout (hero → group/ecosystem globe → trusted brands → selected projects → testimonials), with a light-paper layer on internal pages.

**Avoid** (from the brief): excessive glassmorphism, purple gradients, colored blobs, heavily rounded cards, emoji icons, glowing borders, the same layout repeated across sections, animating everything.

## 2. How the CSS is layered (read before editing)

Later files override earlier ones, and the homepage components carry their **own scoped tokens**:

| Layer | File | Scope |
|---|---|---|
| Legacy base | `src/app/globals.css` (minified, long lines) | Whole site; many old 8–11px sizes live here |
| Type scale | `src/app/typography.css` | Raises most legacy sizes to 11px; overrides some `globals.css` values |
| Premium layer | `src/app/premium.css` | Loads last. Global tokens, the 12px small-text floor, contact-form text |
| Homepage hero | `src/components/sections/hero.css` | `.dbh`; sized in `--u` (1 comp px at 1774px wide), re-flows below 1024px |
| Homepage sections | `home-sections.css` (`.hs`), `group.css` (`.pg`) | Trusted brands, projects deck, testimonials, globe/group |
| Core services rail | `src/components/sections/core-services.css` | `.cs` |
| Inner pages | `src/app/profile.css` | `.px`; components in `src/components/sections/Page.tsx` |
| Light theme | `src/app/theme.css` | `:root[data-theme='light']` |
| Scroll reveals | `src/app/motion.css` + `src/components/ui/RevealOnce.tsx` | Whole site |
| Buttons | `src/app/buttons.css` | Whole site; `:root` prefix outranks section rules |
| Footer | `src/components/layout/footer.css` | `.ft` |

When a size looks wrong, check all layers; the winning rule is often not in the file you opened first. `globals.css` still contains stale values (for example `.header nav a { font-size: 11px }`) that later layers override.

## 3. Color

**Global tokens** (`premium.css :root`):

| Token | Value | Role |
|---|---|---|
| `--ink` | `#06171c` | Body text on light |
| `--muted` | `#4a5f65` | Secondary text on light |
| `--teal` | `#00756f` | Brand primary on light: buttons, links, labels |
| `--aqua` | `#2bd9c8` | Accent on dark only |
| `--dark` / `--deep` / `--panel` | `#050f14` / `#030a0e` / `#08202a` | Dark surfaces |
| `--paper` / `--paper-2` | `#f5f7f6` / `#eaf0ee` | Light backgrounds |
| `--on-dark` / `--muted-d` | `#eaf4f2` / `#9fb8b6` | Text on dark |
| `--line` / `--line-d` | `#d5dedb` / `rgba(255,255,255,.1)` | Hairlines (decorative only) |

**Homepage-scoped tokens** (they intentionally differ from the global ones):

| Scope | Token | Value |
|---|---|---|
| `.dbh` hero | `--teal` (bright accent), `--bg`, `--ink` | `#7ff3e6`, `#050a10`, `#fcfcfc` |
| `.hs` sections | `--teal`, `--aqua`, `--ink`, `--muted` | `#08736b`, `#7ff3e6`, `#0a1a22`, `#53656b` |
| `.pg` group | `--aqua` | `#7ff3e6` |

Note the name `--teal` means **different colors** in the hero (`#7ff3e6`, bright) and in `.hs` / global (dark teal). Do not move rules between scopes without checking this.

### Verified contrast pairs

| Pair | Ratio | Use |
|---|---|---|
| ink `#06171c` on paper | 17.02 | Everything |
| muted `#4a5f65` on paper | 6.26 | Body OK |
| teal `#00756f` on paper | 5.17 | Links, labels |
| white on teal `#00756f` | 5.56 | Primary button |
| white on dark `#050f14` | 19.36 | Everything |
| `#eaf4f2` on dark | 17.26 | Primary text on dark |
| `#9fb8b6` on dark | 9.22 | Secondary text on dark |
| aqua `#2bd9c8` on dark | 10.93 | Accent text on dark |
| dark on aqua fill | 10.93 | Text on aqua buttons |
| hero `#7ff3e6` on `#050a10` | 15.00 | Hero accent |
| deep mint `#08736b` on white | 5.71 | Passes |
| deep mint `#08736b` on light band `#ececf0` | 4.85 | Passes; do not lighten |
| homepage muted `#53656b` on paper | 5.67 | OK |
| **teal `#00756f` on dark** | **3.48** | **Fails body text.** Large text or non-text accents only; use aqua |
| **aqua `#2bd9c8` on paper** | **1.65** | **Never as text on light** |
| line on paper | 1.28 | Decorative dividers only |

**Rules**
- Accent text on dark is **aqua**; on light it is **teal**. Do not swap them.
- Text over photography needs a scrim; check it per image, not per token. Not yet checked per slide.
- Never convey information by color alone.

## 4. Typography

Four families, loaded with `next/font/google` in `src/app/layout.tsx`:

| Variable | Family | Used for |
|---|---|---|
| `--font-display` → `--font-heading` | Space Grotesk | Headings on internal and global pages |
| `--font-text` → `--font-body` | DM Sans | Body text |
| `--font-mono` → `--mono` | JetBrains Mono | Labels, numbers, eyebrows |
| `--font-hero` | Figtree | Homepage hero, footer and the `.dbh` / `.ft` scopes |

The original brief specified Satoshi only. Satoshi is still bundled (`src/fonts/Satoshi-Variable.woff2`) but **no stylesheet references it**. This was a deliberate change.

Scale tokens (`premium.css`): `--type-hero clamp(40px, 7.2vw, 116px)`, `--type-section clamp(34px, 4.6vw, 68px)`, `--type-case clamp(30px, 3.4vw, 52px)`, `--type-subheading clamp(21px, 1.9vw, 28px)`, `--type-body clamp(16px, 1.2vw, 18px)`, `--type-label 12px`. Phones (≤767px) cap these at 56 / 44 / 30 / 22 / 16px.

- **Floor: 12px.** `premium.css` has a "Small-text floor" block that enforces it where older rules set 8–11px. Do not introduce anything smaller. See Known gaps for what is still below it.
- Emphasis in headings uses `<em>` (upright, accent color), not italics.

## 5. Spacing and layout

`--gutter: clamp(24px, 6vw, 110px)`; 40px ≤1023px; 24px ≤767px. `.wrap` max 1600px. Section padding `clamp(76px, 8.4vw, 132px)`; 70px on mobile. `scroll-padding-top: 84px` for the fixed header.

Homepage breakpoints in use (hero and section layers): ≤339, ≤399, ≤600, ≤1023, 1024–1279 and ≥1024. No horizontal overflow at 360 / 390 / 768 / 1440 (re-measured 2026-12-17); the project's Playwright suite covers 320 to 2560.

## 6. Components

Observed on the shipped homepage (not the brief's idealised values):

- **Hero buttons** `.dbh-btn`: 12–14px radius, 48–52px tall on phones, white-on-teal primary and outline secondary.
- **Round controls** `.dbh-round`, `.hs-round`, `.hs-close`: circular, **44×44** on touch layouts.
- **Pager dots:** 28–32px wide × 44px tall hit areas around 8px dots (meets WCAG 2.5.8; deliberately not widened to 44 so the dots stay close together).
- **Header (mobile):** logo link, "Get in Touch" pill and burger all 44px tall, aligned on one centre line.
- **Panels / cards** (`.pg-panel`, `.dbh-features`, deck cards): 14–22px radius, translucent fill with `backdrop-filter` blur on some.
- **Social rail** (`.dbh-social`, hero, ≥1024px only): vertical column on the hero's right edge, centred on the same axis as the slide-control buttons. 44×44 circular icon buttons with Simple Icons glyphs (`src/components/ui/SocialIcons.tsx`, CC0), a "Follow us" label on a dark capsule, and a hairline. Resting teal halo on every icon plus a pulse that travels hairline → icons every 5s; hover grows a teal fill, shows the network name, and nudges the glyph toward the pointer. Transform and opacity only; the wave, tooltip slide and pointer drift are off under `prefers-reduced-motion` (the static halo stays). **Profile URLs live in `socialLinks` in `src/data/site.ts`; an entry with an empty `href` shows its icon without a link.**
- **Focus:** `:focus-visible` outline, aqua on dark surfaces (`.ft`), teal on light. Keep on every interactive element.
- **Portfolio mosaic** (`.hs-portfolio`, `.hp-*`): 1360px grid, 20px gutters, 500px tiles, two wide over three. Tiles turn on their diagonal (`rotate3d(-1, 1, 0, 180deg)`, .8s ease-in-out, 1200px perspective): hover or keyboard focus with a pointer, tap with touch (one open at a time, plus a close button). Reduced motion cross-fades the faces. The five tiles are `featuredProjects` (the first five in `src/data/projects.ts`); each links to its case study.
- **Client stories** (`.hs-vt`, `.vt-*`): three portrait cards, side cards tilted 4°, one active at a time.
- **Straight rules** (`.hs-rule`): decorative lines are straight and full width. No waves.
- **Footer light line** (`.ft-beam`): a streak loops 28px below the footer's top edge (`--beam-y`) every 9s in the theme accent (`--beam`).
- **Footer** `.ft`: h2 column headings (so heading order never skips), 44px link rows below 1024px.

**Divergence from the brief to decide on:** the brief says to avoid heavily rounded cards and excessive glassmorphism, and the original system used 2–3px radii. The rebuilt homepage uses 10–22px radii and blurred translucent panels. That may be intended for the new direction; if it is, update the brief rather than leaving this unrecorded.

## 7. Touch targets

Policy: **44×44px on touch layouts, 24×24px absolute minimum (WCAG 2.2 AA 2.5.8) everywhere**, 8px+ between targets. Inline text links inside a paragraph are exempt. Hover must never be the only way to reach anything.

### Themes (dark default, light optional)

`<html data-theme="light|dark">` is the single source of truth. An inline `<head>` script sets it from `localStorage['devbay-theme']` before first paint; dark is the default and there is no system-preference detection. `ThemeToggle` (`src/components/ui/ThemeToggle.tsx`) sits in the hero bar, sticky header, mobile menu and footer, switches with a circular View Transition reveal (instant under reduced motion) and updates `meta[name=theme-color]`.

All light rules live in `src/app/theme.css`, nested under `:root[data-theme='light']`; dark remains the untouched base. Never put light overrides in the other CSS files.

Light palette (neutral grey, white cards, the DevBay emerald as the one accent):

| Token | Value | Use |
|---|---|---|
| `--lt-page` / `--lt-band` | `#f3f4f6` / `#e5e7eb` | page and alternating bands |
| `--lt-card` / `--lt-card-2` | `#ffffff` / `#f3f4f6` | cards, panels, pins |
| `--lt-ink` / `--lt-muted` | `#111827` / `#4b5563` | text (about 16:1 / 7:1 on page) |
| `--lt-teal` / `--lt-deep` | `#08736b` / `#075f59` | accent text, primary CTA (white on it 5.7:1), hover |
| `--lt-blue` | `#1f55b8` | secondary accent (gradients, wave) |
| `--lt-line` | ink at 13% | hairlines |

Rules: the hero artwork, copy, rail and controls keep their dark cinematic treatment in both themes (images always full-bleed and unfaded) while the hero navbar becomes a white bar in light; the light theme starts at the sticky header and the sections below, and the footer stays deep graphite as a bookend. Photographs (project cards, slide art, story media) keep their dark scrims and white text in both themes; the globe stays navy; slide artwork dissolves into `--lt-hero`, with a top band for the nav and a bottom band for the feature row. Internal pages only re-theme the header, footer and menu; their own dark bands stay dark by design.

## 8. Motion

Scroll reveals are timed, not tied to the scroll position. `RevealOnce.tsx` marks an element `data-shown` when it enters the screen from below and `motion.css` plays its entrance (about .6s): `.slide-r` / `.slide-l` bring the two halves of a title together, `.slide-fade` fades sublines, tiles and panels rise. It plays on every scroll down and never moves anything on the way up. Content already on screen at load is not animated. The globe holds its picture while the page scrolls, because smooth scrolling shares the main thread with it.

Micro 150–250ms, components 300–500ms, section reveals 600–900ms, cinematic 900–1200ms. Animate `transform` and `opacity` only. GSAP for scroll sequences, Motion for component transitions, never both on one property of one element; one Lenis loop driven by GSAP. The stat count-up runs once when scrolled into view and shows the final figure immediately under `prefers-reduced-motion: reduce`. Reduced motion must remove movement, stop autoplay and marquees, and keep every final state visible.

## 9. Heading structure

One `<h1>` per page, no skipped levels. Where the existing CSS is keyed to the tag name, the **level is set with `role="heading" aria-level`** instead of changing the tag, so no visuals move:

- `/ecosystem`: the item headings under the `h1` are `h3` with `aria-level={2}`.
- Footer column headings are real `h2`.

If you restyle those sections, prefer converting to real `h1` / `h2` tags and updating the CSS selectors together.

## 10. Content rules

No invented metrics, clients, testimonials, addresses or contacts. Company content comes from the Corporate Profile; `docs/CONTENT-AND-ASSETS.md` lists everything that still needs confirming.

## 11. Pre-delivery checklist

- [ ] Text contrast ≥ 4.5:1 (3:1 for 24px+), checked against the **actual** background, including photos
- [ ] Teal never used for small text on dark; aqua never for text on light
- [ ] Touch controls 44×44 on mobile; nothing under 24×24
- [ ] Visible `:focus-visible` on light and dark surfaces
- [ ] One `<h1>` per page, no skipped heading levels
- [ ] Text ≥ 12px, body 16px+
- [ ] No horizontal scroll at 320–2560px
- [ ] Reduced-motion path verified; content visible without JS animation
- [ ] SVG icons only (Lucide); no emoji

## 12. Status

The Playwright suite checks layout, header fit, behaviour and axe accessibility in both themes; run it after any style change. Still unchecked: text over photography slide by slide, real iOS and Android devices, Safari, and a manual screen-reader pass. `globals.css` still contains dead rules from the first version.
