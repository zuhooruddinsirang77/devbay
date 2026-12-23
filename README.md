# DevBay Technologies

The DevBay company website: Next.js App Router, React, TypeScript. Content comes from `docs/Devbay Corporate Profile  2026.pdf`.

## Run locally

Requires Node.js 20.9+ and npm.

```sh
npm install
npm run dev        # http://localhost:3001
npm run lint
npm run typecheck
npm run build
npm run start      # also port 3001, so stop the dev server first
npm run test:e2e
```

To test a production build, serve it on another port and point the tests at it:

```sh
npx next start -p 3002
TEST_URL=http://localhost:3002 npm run test:e2e
```

## Where to edit content

| What | File |
|---|---|
| Navigation, services, countries on the globe, client logos, testimonials, social links | `src/data/site.ts` |
| Homepage film captions, timing and framing | `src/components/sections/CinematicFilm.tsx` (frames in `public/cinematic`) |
| Projects and case studies (each gets a page at `/work/<slug>`) | `src/data/projects.ts` |
| Company story, figures, founders, team, advisors, industries, white-label products, tech stack, email and offices | `src/data/company.ts` |

A new service also needs a picture at `public/images/services/<slug>.webp`. A social network with an empty `href` shows its icon without a link.

## Before launch

1. Set `NEXT_PUBLIC_SITE_URL` to the live HTTPS address **before building**. Without it the site asks search engines not to index it.
2. Set `CONTACT_WEBHOOK_URL`. Without it the contact form cannot deliver messages.
3. Replace the "Client Name" testimonial.
4. Work through the list in [docs/CONTENT-AND-ASSETS.md](docs/CONTENT-AND-ASSETS.md).

## Configure enquiry delivery

Copy `.env.example` to `.env.local` and configure a server-side HTTPS webhook:

```dotenv
CONTACT_WEBHOOK_URL=https://your-approved-delivery-provider/endpoint
CONTACT_WEBHOOK_TOKEN=your-server-only-token
```

The webhook receives JSON containing `name`, `company`, `email`, `phone`, `service`, `details`, `source` and `submittedAt`. It must **confirm actual acceptance** with a 2xx response. The optional token is sent in `Authorization: Bearer …`. Credentials never reach the browser.

Without a configured provider, `/api/contact` returns **503** and the form explicitly says the message was not sent. It keeps the entered values and points the visitor to info@devbay.ai.

The throttle permits three attempts per normalized email per ten minutes on one Node process. For multiple instances or stronger abuse prevention, connect a shared rate-limit store and the hosting provider’s bot protection. No external CAPTCHA or tracker loads by default. No form submissions are logged by this code.

## Deployment

Deploy to Vercel as a Next.js project, or run `npm ci`, `npm run build` and `npm run start` on a Node host. The contact form needs a server, so this is not a static export. The build downloads its fonts from Google Fonts and then serves them from the site itself, so the build machine needs internet access.

## Tests

Playwright uses the installed Chrome. The suite covers layout and header fit at ten widths, every page type, accessibility (axe, WCAG A/AA) in both themes, the hero, scroll animations, services rail, globe, mobile menu, theme switch and contact form. Not covered: real iOS and Android devices, Safari, and a manual screen-reader review.

Design rules are in [design-system/devbay/MASTER.md](design-system/devbay/MASTER.md).
