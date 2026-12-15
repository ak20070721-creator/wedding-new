# Hitesh & Anjali (`#हितAnjali`) — Royal Wedding Invitation

A bespoke, photo-free groom-side digital wedding invitation crafted for **Hitesh & Anjali** on **17–18 January 2027** at **Mist Paradise, Karjat, Mumbai**, hosted by **The Waghela Family**.

---

## Run Locally

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the local URL shown in the terminal (default `http://localhost:5173`).
3. **Production build & preview**
   ```bash
   npm run build
   npm run preview
   ```

---

## Customizing Details (`src/data/wedding.js`)

All names, dates, times, venue notes, family lists, countdown timestamps, and copy live in [`src/data/wedding.js`](./src/data/wedding.js):
- **Countdown**: `countdown.startIso` uses `2027-01-17T10:00:00+05:30` (IST) so every guest sees accurate remaining time regardless of their timezone.
- **Schedule Events**: Edit `days[0].events` (17 Jan, Sunday) and `days[1].events` (18 Jan, Monday). Each event's `startIso` and `endIso` drive both Google Calendar links and `.ics` downloads in `Asia/Kolkata`.
- **Family & Compliments**: Update `family.complimentsList` in `src/data/wedding.js`.

---

## Adding Real Photos Later

By design, the site contains **zero stock photos or AI faces**—all visuals are custom SVG illustrations. When you have real wedding photographs later:
1. Place optimized WebP/JPEG images in `public/images/`.
2. Add entries to `weddingConfig.gallery.images` in `src/data/wedding.js`:
   ```js
   gallery: {
     heading: 'Cherished Moments',
     images: [
       { src: '/images/celebration-1.webp', alt: 'Hitesh and Anjali wedding celebration', caption: 'Royal Celebrations' },
     ],
   },
   ```
3. The `PhotoGallery` section automatically appears once `images` is non-empty.

---

## Audio & Licensing Note

- The site never autoplays audio on page load. Music starts only after clicking **Open Invitation** (or toggling the **Music** button).
- By default (`audio.customTrackUrl: null`), a soft **Tanpura / Sitar-style ambient drone** is synthesized in-browser using the **Web Audio API** (zero external copyrighted audio files).
- To use your own royalty-free instrumental track instead, place an `.mp3` / `.ogg` file in `public/audio/celebration.mp3` (with documented license) and set `audio.customTrackUrl: '/audio/celebration.mp3'` in `src/data/wedding.js`.

---

## Deploying to Render

Render deploys static Vite sites directly from a Git repository using the included [`render.yaml`](./render.yaml) Blueprint:

1. **Push this project to GitHub**
   ```bash
   git add .
   git commit -m "Convert wedding website to groom-side invitation"
   git push
   ```
2. **Deploy on Render**:
   - Sign in to [dashboard.render.com](https://dashboard.render.com).
   - Click **New + → Blueprint** (or **New + → Static Site**) and connect your repository.
   - Render reads [`render.yaml`](./render.yaml) automatically (`npm ci && npm run build`, publish `dist`).
