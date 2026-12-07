# SP Construction Materials: agent notes

Marketing and enquiry website for a construction equipment rental business (formwork/shuttering plus power machines). It has no accounts, payments, cart checkout or database. Visitors build a quote list and send it as a Netlify Forms submission, and staff reply by phone.

## Architecture

- **TanStack Start + React 19**, file routes in `src/routes/`. `src/routeTree.gen.ts` is generated, so don't edit it.
  - `/` → `src/components/MarketingPage.tsx` (hero, ticker, formwork + machines sections, slab kit, how-it-works, enquiry)
  - `/equipment/$slug` → `src/routes/equipment/$slug.tsx` → `src/components/ProductPage.tsx`. Unknown slugs throw `notFound()` → `NotFoundPage`.
- **Data** (static, typed): `src/data/products.ts` holds the categories, the 14 items (slug, code like `FW-01`/`MC-01`, unit, copy, uses, notes, image), `findProduct`, `productsIn` and the `cdnImage()` helper. `src/data/site.ts` holds brand, contact details (empty = hidden), form name/endpoint and hire period options.
- **Quote list**: `src/lib/quote.tsx`. A React context provided in `src/routes/__root.tsx` that maps slug → quantity, saves to `localStorage` (`sp-rental-quote`) and restores after mount, so SSR stays deterministic. `summarizeQuote()` produces the plain-text `items` field.
- **Enquiry form**: `src/components/EnquiryForm.tsx` POSTs URL-encoded data to `/__forms.html` (SSR catch-all would swallow `/`). Fields: `form-name`, `subject`, `items`, `bot-field`, `name`, `phone`, `email`, `site-location`, `start-date`, `duration`, `message`. **`public/__forms.html` must list exactly these names.** A test enforces this. A response that still contains `data-netlify=` (an unprocessed preview) is treated as failure. On success, the quote list is cleared.
- **Images**: originals live in `public/img/*.jpg` (AI-generated). Always render them through `cdnImage(src, width)` (Netlify Image CDN, WebP), not the raw path.

## Design conventions

- Industrial "rental yard" look: concrete background (`concrete`), off-black `ink`, a single safety-yellow accent (`signal`), hazard stripes (`.hazard`), blueprint grid (`.blueprint`), a fixed grain overlay on `body::before`.
- Fonts: Big Shoulders Display (`.display`, uppercase headings), Archivo (body), JetBrains Mono (`.mono` labels/codes), loaded from Google Fonts in `__root.tsx`.
- Tokens live in the `@theme` block of `src/styles.css`. Use them (`bg-ink`, `text-signal`, …) instead of raw hex values. Buttons: `.action` (primary yellow), `.action-ghost` (outlined).
- Square corners everywhere, with hard offset shadows on hover. No emojis. Keep the motion CSS-only and respect `prefers-reduced-motion`.

## Notes

- Prices are intentionally not shown. Rates, deposit and availability are confirmed on a call-back, and the copy says so.
- Contact details are not yet provided by the owner. Fill in `site.contact` rather than hardcoding numbers in components.
- Tests (`vitest`) cover catalogue lookup and the enquiry flow (payload, empty-list validation, HTTP/network errors, retry, duplicate submits, registration sync).
- TypeScript stays on v6 because the Netlify adapter's build tooling depends on it.
