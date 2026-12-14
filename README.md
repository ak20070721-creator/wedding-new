# Anjali & Hitesh (`#हितAnjali`) — Royal Wedding Invitation

A bespoke, photo-free digital wedding invitation crafted for **Anjali & Hitesh** on **17–18 January 2027** at **Mist Paradise Resort, Karjat, Maharashtra**, designed by **The Sinha Family**.

---

## ⚠️ Confirm Before Sharing (Reference Card Conflicts)

The website defaults to the **Long Poster** schedule. Please confirm the following differences between your reference cards before sharing the live link with guests:

| Item | Long Poster (Currently Live) | Formal Cream / Wedding-Day Cards |
| :--- | :--- | :--- |
| **Engagement** | `11:00 AM` (17 Jan) | `9:00 AM onwards` (17 Jan) |
| **Mehendi** | `5:00 PM` (17 Jan) | `5:00 PM onwards` (shared *"Mehendi & Sangeet"*) |
| **Pooja & Matkor** | `7:00 PM` (17 Jan) | `6:00 PM onwards` (*"Puja and Matkor"*; omitted on 3-event card) |
| **Sangeet Night** | `8:00 PM` (17 Jan) | `5:00 PM onwards` (shared with Mehendi) |
| **Wedding Ceremony (18 Jan)** | `6:00 PM` | `7:30 PM onwards` (*Mr. Ajay & Mrs. Anju* card) |
| **Haldi (17 Jan)** | `2:00 PM` | `2:00 PM onwards` (Matches) |
| **Compliments Card Spelling** | *"With Best Compliments From"* | Card prints *"WITH BEST COMPLEMENTS FROM"* |

You can adjust any timing or wording in seconds inside [`src/data/wedding.js`](./src/data/wedding.js).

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
- **Countdown**: `countdown.startIso` uses `2027-01-17T10:30:00+05:30` (IST) so every guest sees accurate remaining time regardless of their timezone.
- **Schedule Events**: Edit `days[0].events` (17 Jan, Sunday) and `days[1].events` (18 Jan, Monday). Each event's `startIso` and `endIso` drive both Google Calendar links and `.ics` downloads in `Asia/Kolkata`.
- **Family & Compliments**: Update `family.complimentsList` and `family.honouringList`.

---

## Connecting Supabase for RSVP Storage

By default, if Supabase environment variables are absent, the RSVP form automatically saves responses to the visitor's browser `localStorage` so the site works out of the box.

To store guest RSVPs centrally in Supabase:

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in your Supabase dashboard and run [`supabase/rsvps.sql`](./supabase/rsvps.sql).
   - This creates the `public.rsvps` table and enables **Row Level Security (RLS)** so anonymous guests can **only `INSERT`** new RSVPs (never read or modify other guests' responses).
3. Copy `.env.example` to `.env` (for local development) and fill in your **Project URL** and **anon public key** from **Project Settings → API**:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-public-anon-key
   ```
   > **Security note:** Never put your `service_role` key in any `VITE_*` variable or frontend code.
4. **Viewing Guest Responses:** Open **Table Editor → `rsvps`** in your Supabase dashboard (or export as CSV directly from Supabase).

---

## Adding Real Photos Later

By design, the site contains **zero stock photos or AI faces**—all visuals are custom SVG illustrations. When you have real engagement or wedding photographs later:
1. Place optimized WebP/JPEG images in `public/images/`.
2. Add entries to `weddingConfig.gallery.images` in `src/data/wedding.js`:
   ```js
   gallery: {
     heading: 'Cherished Moments',
     images: [
       { src: '/images/engagement-1.webp', alt: 'Anjali and Hitesh ring ceremony', caption: 'The Ring Exchange' },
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

Render deploys static Vite sites directly from a Git repository (GitHub, GitLab, or Bitbucket) using the included [`render.yaml`](./render.yaml) Blueprint:

1. **Push this project to GitHub** (or GitLab / Bitbucket):
   ```bash
   git init
   git add .
   git commit -m "Initial royal wedding invitation"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. **Deploy on Render**:
   - Sign in to [dashboard.render.com](https://dashboard.render.com).
   - Click **New + → Blueprint** (or **New + → Static Site**) and connect your repository.
   - Render reads [`render.yaml`](./render.yaml) automatically:
     - **Build Command**: `npm ci && npm run build`
     - **Publish Directory**: `dist`
     - **Rewrite Rule**: `/* → /index.html`
   - (Optional) If using Supabase for RSVPs, fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` when prompted.
   - Click **Apply / Deploy Static Site**. Your live `https://<service-name>.onrender.com` URL will be ready in ~1 minute.

---

## Deploying to Vercel

### Option A: GitHub + Vercel Dashboard (Recommended)
1. Push this folder to a GitHub repository.
2. Log in to [vercel.com](https://vercel.com) and click **Add New… → Project**.
3. **Import** your GitHub repository. Vercel automatically detects **Vite** (`npm run build`, output directory `dist`).
4. Expand **Environment Variables** and add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (if using Supabase).
5. Click **Deploy**.

### Option B: Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```
Add environment variables via `vercel env add VITE_SUPABASE_URL` and `vercel env add VITE_SUPABASE_ANON_KEY` before deploying to production.

### Custom Domain Tip
In your Vercel Project → **Settings → Domains**, add a custom domain such as `hitanjali.com` or `anjaliandhitesh.in` and point your DNS `A`/`CNAME` records as instructed by Vercel (automatic HTTPS included).
