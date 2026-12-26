# Linden House — Cafe Landing Page

Single-page React landing page built with Vite using a rich **no-white** architectural cafe palette drawn directly from the room (**Deep Linden Green `#142921`** / **Footer `#0E1F18`**, **Warm Espresso `#241B16`**, **Warm Honey-Sand `#EADBC2`**, **Eucalyptus Sage `#C9D8CB`**, **Warm Clay `#E8CEBE`**, **Warm Parchment `#F5EBD8`** form sheet, **Burnished Brass `#D69848`**, and **Deep Crimson `#9E1030`** for form errors), paired with **`Newsreader`** (medium `500`), **`DM Sans`**, and **`IBM Plex Mono`**, and 12 unique cafe photographs.

> **Sample data:** Currently populated with fictional preview data (`Linden House`, Indiranagar, Bengaluru) so every section, menu tab, live open status, gallery caption, and booking-hours rule works out of the box. Replace it with real cafe details before launch.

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

All copy, opening hours, menu items, daily rhythm shifts, gallery captions, FAQs, sample quotes, WhatsApp number, and photo paths live in `src/data/cafe.js`:

1. Replace `name`, `city`, `timeZone`, `address`, `currency`, `hours`, `menuTabs`, `dailyRhythm`, `story`, `gallery` (including `caption`), `craft`, `gatherings`, `faqs`, and `reviews` (set `reviews: []` to omit the Guest notes section).
2. Add your real `whatsappNumber` (digits with country code), `phoneHref`, `googleMapsUrl`, and `instagramUrl`.
3. Set `isSampleData: false` to hide the sample-data notes.
4. Update `<title>` and `<meta name="description">` in `index.html`.
5. Swap any images in `public/images/` while keeping the filenames or updating paths in `src/data/cafe.js`.

## Section rhythm

Alternating full-bleed bands inside `<main>`:

1. **Hero** (dark, full-width edge-to-edge) — Live open/closed status & clock line, upright `Instrument Serif` title, dual CTAs, and bottom mono info rail.
2. **Menu through the day** (honey-sand) — Tabbed menu (`Morning`, `Afternoon`, `Evening`) with 12-col split list + sticky photo and preset reservation button.
3. **Morning to night** (linden green) — 3-photo `4/3` triptych linking straight into each menu tab.
4. **Our story** (eucalyptus sage) — Asymmetric editorial spread with top statement row, framed pour-over portrait, bold 3-stat strip, and 3-chapter day breakdown.
5. **Inside the room** (warm clay) — Uneven 5-photo lookbook with hover captions and full keyboard-trapped lightbox.
6. **Coffee and kitchen** (espresso) — Asymmetric `16/10` lead image over a 4-column hairline origin ledger.
7. **Group tables** (honey-sand) — Group booking showcase prefilling `6` guests at `18:00`.
8. **Guest notes** (espresso) — Asymmetric upright pull-quotes (clearly labeled preview reviews).
9. **Good to know** (eucalyptus sage) — Sticky heading paired with accessible `inert` accordion items.
10. **Reserve a table** (linden green) — Single Warm Parchment form panel with opening-hours validation, quick time/guest buttons, and WhatsApp message builder.

The transparent sticky **Header** and 3-band **Footer** (`Visit us`) stay static without scroll-reveal animations.

## Accessibility & motion

- Quiet GPU-composited fade-and-rise motion on `<section>` elements inside `<main>`, with `Header` and `VisitFooter` kept strictly free of entrance animations; full `prefers-reduced-motion: reduce` support.
- Flat editorial surfaces with soft shadows reserved strictly for the scrolled sticky header and mobile action bar.
- Roving-`tabIndex` arrow-key navigation on `Morning` / `Afternoon` / `Evening` tabs, synced with the **Morning to night** section.
- Full `Tab` / `Shift+Tab` focus trap, `ArrowLeft` / `ArrowRight`, and `Escape` close with focus restoration in the gallery lightbox.
- Multi-error validation summary (`role="alert"`) with clickable field links, inline errors, past-date blocking, and opening-hours validation on the booking form.
- Collapsed FAQ panels marked `inert`, and scroll padding/margins tuned so keyboard focus clears both the sticky header and bottom action bar.
