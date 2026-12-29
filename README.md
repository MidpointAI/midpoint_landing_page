# Midpoint website

Marketing site for [Midpoint](https://midpointverified.com), insurance verification for builders and general contractors.

Built with Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4, and Framer Motion. Deployed as a standalone container to Google Cloud Run.

## Develop

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>.

Other scripts:

```bash
npm run build   # production build (standalone output)
npm run start   # serve the production build
npm run lint    # eslint
npx tsc --noEmit
```

## Structure

- `app/` — routes. Home, `/how-it-works`, `/pricing`, `/team`, `/resources`, `/book`, `/one-pager`, the legal pages, and partner landing pages such as `/olive-and-vine`. Old addresses redirect in `next.config.ts`.
- `components/site/` — the Forest & Cream design: header, footer, home sections, the resource guide (`resources/`) and the consultation form (`consultation/`). The form's questions are in `consultation/questions.ts`.
- `app/styles/` — the design's CSS. Tokens, the type scale and the grid are in `system.css`. See `DESIGN.md` before adding a page or a component.
- `app/globals.css` — Tailwind setup and the shadcn tokens used by the legal, risk transfer and checkout pages.
- `public/media/` — photos, screenshots and the endorsement video.

The site is light only.

### Partner links

`/olive-and-vine` shows the homepage with a welcome line. Any other link can carry `?ref=name` (or `utm_source`), for example `/?ref=podcast-name`. The name is kept in the visitor's tab and sent with their consultation request. See `lib/campaign.ts`.

### Self-checkout (hidden)

The quote wizard and Stripe checkout (`components/v2/quote-modal-v2.tsx`, `lib/stripe-client.ts`, and the `app/api/*checkout*` routes) are intentionally not mounted. To re-enable, mount the modal in `components/site/site-chrome.tsx` and add a button that opens it.

## Environment variables

| Variable | Used by |
| --- | --- |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | Consultation form email (client, build-time) |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_SHEET_ID` | `/api/book` (writes submissions to a sheet) |
| `SLACK_WEBHOOK_URL` | `/api/book` (notification) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | Stripe checkout (currently hidden) |

`NEXT_PUBLIC_*` values are baked in at build time; see the `ARG`s in the `Dockerfile`.

## Deploy

Pushes to `main` run type-check and lint, build the Docker image, push it to Artifact Registry, and deploy to Cloud Run (`.github/workflows/ci.yml`). Pull requests run the checks only.
