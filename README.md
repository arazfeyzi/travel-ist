# Istanbul: Four Days, Two Continents (Family Trip Web App)

Mobile-first static trip hub for **Dec 24–28, 2026** (7 travelers across 3 generations, $400/day cap).

## What's inside
- `index.html` + `styles.css` + `app.js` — Zero-build static web app (no `npm install` or bundler required!)
- `data/live-updates.js` — **Single tiny file to edit** whenever you want to post a pinned announcement, add your hotel/home base, enter Monday's flight time, or flip bookings to `"confirmed"`.
- `data/trip-data.js` — Full verified itinerary, coordinates, official provider links (checked Dec 24, 2026), budget scenarios, checklist, emergency contacts & Turkish phrases.
- `assets/` — Custom mobile-optimized editorial Istanbul illustrations + PWA app icon.
- `manifest.webmanifest` — Lets family members tap **Share → Add to Home Screen** on iPhone or Android.

## How to post a live update during the trip (10 seconds)
1. Open `data/live-updates.js`.
2. Edit `pinnedAnnouncement.headline` / `message`, append a line to `updatesFeed`, or fill in `homeBase` / `departure` / `bookingStatuses`.
3. Push/redeploy — everyone refreshing the link on their phone sees the update immediately.

## Free 30-second hosting options (zero build config)
- **Netlify Drop:** Go to `app.netlify.com/drop` and drag-and-drop this `istanbul-trip/` folder to get a live HTTPS link immediately.
- **Cloudflare Pages:** Upload this folder via Direct Upload (`dash.cloudflare.com` → Workers & Pages → Create → Pages → Upload assets) or connect a GitHub repo with build command empty and publish directory `istanbul-trip`.
- **GitHub Pages:** Push this folder to a repo, then enable **Settings → Pages → Deploy from branch**.
- **Vercel:** Run `vercel` inside this folder (or import the repo with Framework Preset: `Other` and Root Directory: `istanbul-trip`).

## Preview locally
```bash
cd istanbul-trip
python3 -m http.server 8080
```
Then open `http://localhost:8080` in your browser (or open Safari/Chrome DevTools mobile view at 390×844).
