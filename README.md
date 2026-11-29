# Vietnam trip app

Mobile-first travel companion (28 Dec 2026 - 16 Jan 2027). Plain HTML, CSS and JavaScript, no build step. Works offline after the first visit.

## Structure

- `js/data.js`: all trip content (days, places, bookings, emergency info). The only file to change for a new trip.
- `js/app.js`: pages and logic.
- `js/store.js`: device-local storage (notes, ticks, edits, spots, links in localStorage; documents in IndexedDB).
- `sw.js`: offline cache. Bump `VERSION` on each release.

Data entered in the app stays on that device only. The site is public: no passport numbers, phone numbers, emails or booking PINs in `data.js`.

## Deploy (Vercel)

1. Vercel dashboard: Add New > Project > import `bdubiel97/vietnam-app`.
2. Framework preset: Other. No build command, output directory = root.
3. Every push to `main` redeploys automatically.

## Reuse for another trip

Copy the repo, replace `js/data.js`, change `TRIP.id` (keeps device data separate) and the colours in `css/style.css`.

## Weather

[Open-Meteo](https://open-meteo.com) (free, no API key). Hidden when offline.
