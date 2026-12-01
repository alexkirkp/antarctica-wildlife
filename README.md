# Antarctica Wildlife Field Guide (Offline PWA)

An offline-first, glove-friendly Progressive Web App for identifying Antarctic wildlife — **Penguins**, **Seabirds**, **Seals**, and **Whales** — designed for Zodiac cruises, deck spotting, and shore landings.

## Features
- **100% Offline Ready**: All 33 species profiles, field notes, interesting facts, and high-resolution photographs are bundled locally and precached by a Service Worker (`sw.js`).
- **Glove-Friendly UI**: Oversized tap targets (`56px–66px+`), generous spacing, zero typing required (big Quick-ID filter chips + Previous/Next species buttons).
- **Sun Glare / High-Contrast Mode**: One-tap toggle in the header switches between Polar Navy dark mode and high-contrast white/black outdoor mode for bright Antarctic snow glare.
- **Offline Sightings Log**: Tap **Mark as Spotted** on any species to log sightings with timestamps locally on your device.

## How to Install on Your Phone Before Your Trip
PWAs require HTTPS (or `localhost` during testing) to register the Service Worker and install to your Home Screen.

1. **Host the folder** on any static HTTPS host (GitHub Pages, Netlify Drop, Cloudflare Pages, or Vercel — no build step required!).
2. **Open the URL on your phone** while you still have Wi-Fi (before boarding the ship):
   - **iPhone (Safari)**: Wait until the green **Offline Ready** badge appears in the header → tap the **Share** button → **Add to Home Screen**.
   - **Android (Chrome)**: Wait until **Offline Ready** appears → tap the browser menu (⋮) → **Install app** / **Add to Home screen**.
3. **Test in Airplane Mode** before leaving home: open the Home Screen icon with Wi-Fi and cellular off to confirm all 24 photos and pages load instantly!

## Running Locally
```bash
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.
