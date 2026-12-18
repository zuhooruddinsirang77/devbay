# Satoshi

Satoshi is the only website type family. The official variable WOFF2 is self-hosted through `next/font/local`; no font CDN requests are made at runtime. The variable file supports real interpolated weights from 300 to 900, including the requested 400, 500 and 600.

Source: https://www.fontshare.com/fonts/satoshi

The Fontshare package license is retained in `Fontshare-FFL.txt`. The font has not been modified.

The approved type scale is centralized in `src/app/typography.css`. At a 1440px desktop viewport / a mobile viewport:

| Role | Desktop | Mobile | Weight |
|---|---:|---:|---:|
| Hero | 100px | 46px | 600 |
| Section heading | 64px | 36px | 600 |
| Case study title | 48px | 30px | 600 |
| Subheading | 28px | 22px | 500 |
| Body | 18px | 16px | 400 |
| Navigation | 15px | 18px | 500 |
| Button | 15px | 16px | 600 |
| Section label | 12px | 11px | 500 |
| Impact metric | 100px | 48px | 600 |

Desktop sizes interpolate with `clamp()` through tablet widths. Headline tracking is tight, with body line spacing preserved. Small and short viewports allow content to grow without clipping or overlapping controls.
