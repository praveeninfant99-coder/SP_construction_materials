# SP Construction Materials

Website for **SP Construction Materials**, a construction rental business. It showcases everything available for hire and lets visitors send a rental quote request with quantities and site details.

**Formwork & shuttering:** column box, earth beam, centering sheets, jacky (prop jack), span.
**Machines & tools:** welding, cutting, drilling, breaking, tile cutting, vibrator, ladders, tree cutting, tile polishing.

## What's on the site

- **Home page** (`/`): hero, scrolling equipment ticker, the formwork catalogue (with a one-click "slab kit" of centering sheets, jackies and spans), the machines catalogue, a four-step "How hiring works" section, and the rental request form.
- **Equipment pages** (`/equipment/<item>`): photo, description, typical uses, notes to share before hiring, related items and the request form.
- **Quote list**: visitors add items from any page. The list stays in their browser between pages and visits, and the header shows how many items it holds.
- **Rental request form**: equipment and quantities, name, phone, optional email, site location, start date, hire period and notes. Submissions go to **Netlify Forms**. You can read them in the Netlify dashboard and set up email notifications there.

## Tech

- [TanStack Start](https://tanstack.com/start) (React 19) with file-based routes
- Tailwind CSS v4
- Netlify Forms for rental requests
- Netlify Image CDN for resized WebP product photos
- Product photography generated with Netlify AI Gateway (Gemini image model) and stored in `public/img/`

## Run locally

```bash
npm install
netlify dev        # or: npm run dev
```

Form submissions are only processed on a deployed Netlify site, not in a local preview.

## Customising

- **Phone, WhatsApp, email, yard address, opening hours:** `src/data/site.ts` → `contact`. Empty values stay hidden; once filled in, call/WhatsApp buttons appear in the header, the request section and the footer.
- **Equipment list, descriptions, photos:** `src/data/products.ts`.
- **Hire period options:** `src/data/site.ts` → `rentalDurations`.
- **Colours and fonts:** `src/styles.css` (`@theme` block).

If you change the form fields, update `public/__forms.html` to match.
