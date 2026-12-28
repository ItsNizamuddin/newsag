@AGENTS.md

# Project: New Sag Door Step Tailor (marketing + lead-capture site)

Next.js 16.3 App Router · React 19 · TS strict · Tailwind v4 (CSS `@theme` in `src/app/globals.css`, no config file) · nodemailer. No DB, no auth, no tests, no state library. Alias `@/*` → `src/*`.

## Architecture
- **Data (edit here first):** `src/lib/site.ts` (NAP, phones, WhatsApp, hours, areas, nav, general FAQs), `src/lib/services.ts` (all services: content, FAQs, SEO meta; `href` set = has own page, e.g. uniforms), `src/lib/schema.ts` (JSON-LD builders).
- `layout.tsx`: Fraunces + Manrope fonts, title template `%s | New Sag Door Step Tailor`, LocalBusiness JSON-LD, Header/Footer/QuickActions, `<main id="main">` (pages must NOT add their own `<main>`).
- Pages are Server Components: `/`, `/services`, `/services/[slug]` (SSG from `servicePages`, `dynamicParams=false`), `/uniforms`, `/about`, `/contact` (map iframe), legal pages, `not-found`, `opengraph-image`. Each sets its own `alternates.canonical` (layout has none) + breadcrumb JSON-LD via `<JsonLd>`.
- Components: `ui.tsx` (`btn` classes, `Eyebrow`, `SectionHeading`, `PageHero` with breadcrumbs, `CtaBand`), `Icon.tsx` (inline SVG set; add paths there, no icon lib), `FaqAccordion` (server, native `<details>`), `QuickActions` (mobile sticky Call/WhatsApp/Book bar + desktop WhatsApp float). Client: `Header`, `ContactForm` (`defaultService`, `title` props; options from `serviceOptions`).
- `POST /api/contact`: honeypot → trim/length-cap → validate (`src/lib/booking.ts`, shared with the form; email optional) → rate limit (`src/lib/rate-limit.ts`) → CSV `data/leads.csv` + Google Sheet + admin email. Success only if at least one of those worked, else 503 and the form offers WhatsApp. Customer email (if given) goes out via `after()`. User input HTML-escaped via `h.*`.
- `GET /api/export-leads?key=LEADS_EXPORT_KEY`: 404 unless env key matches.
- Env (`.env`, gitignored): `SMTP_HOST/PORT/SECURE/USER/PASS`, `GOOGLE_SHEETS_WEBHOOK_URL`, `LEADS_EXPORT_KEY`.

## Conventions
- Brand: emerald + cream + copper. Tailwind v4 tokens in `globals.css` `@theme`: `forest`, `forest-soft`, `sage`, `ivory`, `paper`, `sand`, `copper`, `copper-bright`, `copper-deep`, `thread`, `muted`; `font-display` for headings. Helpers: `.bg-weave` (dark sections), `.tape`, `.stitch`, `.text-copper-gradient`.
- Copy: plain, simple English for local customers (no "bespoke", "atelier" etc.).
- Content: only facts confirmed by the owner (20+ years, phones, hours, shirt stitching from ₹699, excluding fabric and home visit: `startingPrice` in `services.ts`). No invented stats, testimonials or quotes.
- Visuals: no photos. `components/Art.tsx` = SVG illustration scenes (`<Art name tone label>`, fills a sized relative parent); services map to scenes via `art` in `services.ts`. `components/Logo.tsx` = needle/thread "NS" mark + wordmark; favicons/app icons/`logo.png` in `public/` were rendered from that mark (re-render if the mark changes).
- Next 16: `middleware.ts` deprecated → `src/proxy.ts`; `params` is a Promise. Check `node_modules/next/dist/docs/` for unfamiliar APIs.
- Adding a form field touches: ContactForm `empty` state, route `clean()`/validation, CSV headers/row, Sheet payload, both email templates (escaped `h.*`).

## Known issues (unresolved)
- fs CSV storage fails on serverless hosts (Sheet webhook still works).
- Admin email recipients hard-coded in `api/contact/route.ts`.
- Rate limiting is in-memory (per process; weak on serverless).
- Lead details are still sent in the Google Sheet webhook URL as well as the body; check which one the Apps Script reads before removing.

## Verify
`npm run lint` · `npm run build` · mobile screenshots: headless Chrome can't go below ~500px wide, so load the page in a 390px iframe.
