# Cafe Landing Page

Single-page React landing page built with Vite, following the **one cafe through the day** palette (`#0A1514` Night green, `#F5F5F3` Paper, `#CA8E46` Caramel) and typography (`Lora` 600 + `Geist` 400/500).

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

## Replacing placeholders

All cafe copy, opening hours, contact links, WhatsApp number, menu items, and photo paths live in one file:

- `src/data/cafe.js`

Replace each bracketed placeholder (`[CAFE NAME]`, `[CITY]`, `[ADDRESS]`, `[PRICE]`, `[OPEN] – [CLOSE]`, etc.) and set:

1. `timeZone` (e.g. `'Asia/Kolkata'`, `'Europe/London'`) and 24-hour `open` / `close` times in `hours` to enable live open/closed status and strict booking-time validation.
2. `whatsappNumber` (digits only with country code) so submitting the booking form opens WhatsApp with the guest's details pre-filled.
3. `googleMapsUrl`, `phoneHref`, and `instagramUrl` for live links in the Visit us section.
4. `reviews` (optional, up to 3 real quotes) — the Reviews section stays hidden until real quotes are added.
5. Update `<title>` and `<meta name="description">` in `index.html` with the real cafe name and city.

## Photos

Original generated editorial images live in `public/images/`. Swap them out anytime while keeping the same filenames or updating paths in `src/data/cafe.js`.
