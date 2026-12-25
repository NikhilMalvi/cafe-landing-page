# Linden House — Cafe Landing Page

Single-page React landing page built with Vite using the **one cafe through the day** palette (`#0A1514` Night green, `#F5F5F3` Paper, `#CA8E46` Caramel, `#E11D48` for form errors), `Lora` 600 + `Geist` 400/500 typography, and cohesive editorial cafe photography.

> **Sample preview data:** The site is currently populated with fictional sample data (`Linden House`, Indiranagar, Bengaluru) so every section, menu tab, live open status, and booking-hours rule works out of the box. Replace it with your real cafe details before publishing.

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

All copy, opening hours, menu items, FAQs, sample reviews, WhatsApp number, and photo paths live in one file:

- `src/data/cafe.js`

Before launch:

1. Replace `name`, `city`, `timeZone`, `address`, `currency`, `hours`, `menuTabs`, `story`, `craft`, `gatherings`, `faqs`, and `reviews` (set `reviews: []` to hide the Guest notes section until real verified reviews exist).
2. Add your real `whatsappNumber` (digits with country code), `phoneHref`, `googleMapsUrl`, and `instagramUrl` so booking submits and contact links open live destinations.
3. Set `isSampleData: false` to hide the sample-data notes in Guest notes and the footer.
4. Update `<title>` and `<meta name="description">` in `index.html`.
5. Swap any images in `public/images/` while keeping the same filenames or updating paths in `src/data/cafe.js`.

## UI/UX & Accessibility highlights

- Sliding Caramel pill segmented control with roving `tabIndex` arrow-key navigation (`Morning`, `Afternoon`, `Evening`) synced with the **Daily rhythm** section.
- Accessible **Pause / Play** control on the highlights ticker (also pauses on hover, focus, and `prefers-reduced-motion`).
- Full keyboard focus trap (`Tab` / `Shift+Tab` / `ArrowLeft` / `ArrowRight` / `Escape`) inside the gallery lightbox with focus restoration.
- Multi-error validation summary (`role="alert"`) with clickable links to each invalid field plus inline field errors and opening-hours checks.
- Dynamic sequential section numbering whether `Guest notes` is shown or hidden.
- Scroll padding and margins tuned so keyboard focus is never obscured by the sticky header or mobile bottom action bar.
- Hover zooms and row shifts scoped to `@media (hover: hover) and (pointer: fine)`.
