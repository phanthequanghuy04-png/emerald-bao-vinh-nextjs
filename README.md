# Emerald Bao Vinh — Real Estate Website (Next.js)

A real estate website for Emerald Bao Vinh, Hoa Chau, Hue City — townhouses
(3 floors, 256.07 m², 4 bedrooms / 4 bathrooms, land 133–158 m²), booking
with a 50M VND deposit for a 2% discount, MB Bank loan support up to 70%.

**Live demo:** https://emerald-bao-vinh-nextjs.vercel.app/
**Live demo (original Vite version):** https://phanthequanghuy04-png.github.io/emerald-bao-vinh/
**Original repo (Vite + React):** https://github.com/phanthequanghuy04-png/emerald-bao-vinh

This repo is the **Next.js (App Router) version** of that project — same design,
same content, same listings — rebuilt to show a production Next.js migration.

## What I Built

- Home page, landing pages, login / register, Profile, Admin page
- Lot search, booking to view land, loan calculator (MB Bank 70%)
- 360° VR tour (self-hosted Pannellum), photo galleries, 3D renders, news
- Responsive design for mobile, tablet, and desktop
- Frontend works standalone: when the backend API is unavailable it falls
  back to local data, so the demo is fully usable without a server

## Tech Stack

- **Next.js 16 (App Router)** + React 19 + TypeScript
- Tailwind CSS v4
- Deployed on Vercel (free tier)

## How to Run

```bash
npm install
npm run dev    # http://localhost:3000
npm run build
npm start
```

Optional: point the frontend at the Express backend with `NEXT_PUBLIC_API_URL`
(see `.env.example`; default is `http://localhost:3001`). Without it, the
site uses its built-in local data.

## Status

Demo project — demo accounts use password 123456 for testing only.

## Demo accounts (for demo only)

Built-in local accounts, used when the backend is not running. Sign in with
the email or the phone number as the login name.

| Role | Login (email or phone) | Password |
| --- | --- | --- |
| Admin | admin@emeraldbaovinh.vn (or `admin`) | 123456 |
| User | test@emeraldbaovinh.vn (or `0900000001`) | 123456 |

## What Changed vs. the Original (Vite version)

The original project (`emerald-bao-vinh`) is Vite + React + react-router-dom,
deployed on GitHub Pages under the `/emerald-bao-vinh/` base path. This
migration keeps every page, component, listing, and style identical and
changes only the framework plumbing:

| Area | Original (Vite) | This repo (Next.js) |
|---|---|---|
| Routing | `react-router-dom` (`BrowserRouter`, `Routes`) | Next.js App Router, file-based routes under `src/app/` |
| Links | `<Link to="...">` | `next/link` (`<Link href="...">`) |
| Active nav links | `NavLink` from react-router-dom | A small `NavLink` shim (`src/components/NavLink.tsx`) on top of `next/link` + `usePathname()` |
| Route state | `navigate('/kien-thuc-lien-he', { state: { lot, need } })` | Search params (`?lot=LK05&need=...`) read with `useSearchParams()` |
| App shell | `App.tsx` (`BrowserRouter` + header/footer/toasts/effects) | `src/components/Shell.tsx` (client component) rendered by the root layout |
| Pages | `src/pages/*.tsx` | `src/views/*.tsx` (renamed — Next.js reserves `src/pages/` for the Pages Router) |
| Styling | Tailwind v4 via `@tailwindcss/vite` | Tailwind v4 via the Turbopack plugin; same `globals.css` |
| Base path | `/emerald-bao-vinh/` (GitHub Pages) | `/` (Vercel root) — asset helpers in `src/lib/assets.ts` updated |
| Env vars | `import.meta.env.VITE_API_URL` | `process.env.NEXT_PUBLIC_API_URL` |
| Rendering | Pure client-side SPA | App Router with `dynamic = 'force-dynamic'` per route: pages render on demand, exactly like the original SPA, because the app depends on `localStorage` auth and time-dependent UI (`new Date()` in forms/admin). The root layout, metadata, and route structure are still server components. |

The Express backend (`server/` in the original repo) is not part of this
repo — the frontend talks to it over `NEXT_PUBLIC_API_URL` when it is
available and otherwise uses local fallback data.

## Deploy

Vercel, with the default Next.js settings (Framework Preset: Next.js,
Build Command: `npm run build`). No extra configuration needed.
