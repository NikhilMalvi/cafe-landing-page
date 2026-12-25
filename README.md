# Linden House — Cafe Landing Page

Single-page React landing page built with Vite using the **one cafe through the day** palette (`#0A1514` Night green, `#F5F5F3` Paper, `#FFFFFF` White, `#141414` Ink, `#535353` Grey, `#CCCCCC` Light grey, `#CA8E46` Caramel, and `#E11D48` for form errors on white), `Lora` 600 + `Geist` 400/500 typography, and cohesive cafe photography.

> **Sample data:** Currently populated with fictional preview data (`Linden House`, Indiranagar, Bengaluru) so every section, menu tab, live open status, and booking-hours rule works out of the box. Replace it with real cafe details before launch.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Replacing sample data

All copy, opening hours, menu items, FAQs, sample quotes, WhatsApp number, and photo paths live in `src/data/cafe.js`:

1. Replace `name`, `city`, `timeZone`, `address`, `currency`, `hours`, `menuTabs`, `story`, `craft`, `gatherings`, `faqs`, and `reviews` (set `reviews: []` to omit the Guest notes section).
2. Add your real `whatsappNumber` (digits with country code), `phoneHref`, `googleMapsUrl`, and `instagramUrl`.
3. Set `isSampleData: false` to hide the sample-data notes.
4. Update `<title>` and `<meta name="description">` in `index.html`.
5. Swap any images in `public/images/` while keeping the filenames or updating paths in `src/data/cafe.js`.

## Accessibility & design restraint

- Flat surfaces in the exact 8-color palette, with soft shadows only on the sticky header and phone action bar.
- Single gentle hero entrance on load and a `200ms` crossfade on menu tab switches; full `prefers-reduced-motion: reduce` support.
- Roving-`tabIndex` arrow-key navigation on `Morning` / `Afternoon` / `Evening` tabs, synced with the **Three parts of the day** section.
- Full `Tab` / `Shift+Tab` focus trap, `ArrowLeft` / `ArrowRight`, and `Escape` close with focus restoration in the gallery lightbox.
- Multi-error validation summary (`role="alert"`) with clickable field links, inline errors, past-date blocking, and opening-hours validation on the booking form.
- Collapsed FAQ panels marked `inert`, and scroll padding/margins tuned so keyboard focus clears both the sticky header and bottom action bar.
