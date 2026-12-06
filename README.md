# FLIXZA – Step 02: Discovery

Premium movie, TV and anime discovery. Design language: **NEON PULSE**
(electric violet · subtle magenta · controlled cyan, on a cinematic dark theme with a matching light theme).

> Step 01 was the brand + UI foundation; Step 02 adds the full discovery experience.
> There is **no video playback** and no real catalogue – all 56 titles, cast, studios and artwork
> are fictional and generated in code.

## Requirements
- Node.js **20.9+** (see `.nvmrc`)
- npm 10+

## Install & run
```bash
npm install
npm run dev        # http://localhost:3000
```
```bash
npm run typecheck  # tsc --noEmit
npm run build      # production build
npm start          # serve the production build (service worker is active only here)
npm run icons      # regenerate favicon / app icons / OG image from vector source
```
Optional: set `NEXT_PUBLIC_SITE_URL` (e.g. `https://flixza.example`) so Open Graph URLs resolve correctly.

> `next/font/google` downloads Bricolage Grotesque and Plus Jakarta Sans at build time, so the first
> `npm run build` needs internet access. Fonts are then self-hosted by Next.

## Stack
Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS 4 · `motion` · sharp (icon generation only).
Version ranges in `package.json` are caret ranges – run `npm outdated` to see anything newer.

## Pages
`/` Home · `/movies` · `/tv` · `/anime` · `/explore` · `/genres` (directory) · `/genres/[slug]` ·
`/my-list` · `/search` · `/movie/[slug]` · `/tv/[slug]` (series and anime) · custom 404.

## Discovery (Step 02)
- **Movies / TV Shows / Anime** open with five editorial rails (Trending, Coming soon, Popular, Top rated,
  Recently added), jump links, then the full filterable catalogue.
- **Explore** covers everything, with collection tiles and a content-type switch.
- **Genres**: a 17-genre directory (type filter, sort, find-a-genre, per-type counts) and a page per genre.
- **Filters**: genre (multi-select, match any/all), release year, minimum rating, age group, availability.
  **Sorting**: most popular, trending, top rated, newest, recently added, releasing soonest, A to Z, Z to A.
- Filter state lives in the URL (`/explore?type=anime&genre=mecha,sci-fi&sort=top`), so views are shareable
  and survive refresh. Results load in pages of 18 with infinite scroll and a "Load more" button.
- Cards show a hover preview on pointer devices; touch devices keep quick actions visible.
- Phones get a bottom-sheet filter panel; desktop gets a sticky dropdown toolbar.
- The header **Browse** menu links to Explore, the curated collections and every genre.

The demo catalogue treats **5 Dec 2026** as "today" (`CATALOG_DATE` in `src/lib/catalog.ts`), so
"upcoming", "new" and "recently added" are deterministic. Popularity and trend values are demo numbers.

## Structure
```
src/app/            routes, layout, manifest.ts, globals.css (design tokens + themes)
src/components/
  brand/            Logo mark + geometric wordmark
  layout/           Header, SearchBox, MobileTabBar, Footer
  home/             Hero carousel, editorial Spotlight
  catalog/          PosterCard, WideCard, Rail, DiscoverySections, Explorer (+ FilterSheet, GenreMultiSelect),
                    GenreDirectory, CollectionTiles, KindPage, SearchView, MyListView
  details/          TitleDetails, Episodes
  ui/               Icon set, procedural Artwork, Popover, ThemeSwitcher, buttons
src/lib/            catalog (demo data + search), discovery (filters, sorts, URL params, sections),
                    theme store, My List store, nav
public/             icons, favicon.ico, og.png, sw.js, offline.html
scripts/            generate-icons.mjs
```

## Working features
- Dark / light / system theme, persisted in `localStorage`, applied before first paint (no flash).
- Live search suggestions in the header (↑ ↓ Enter Esc, `/` or ⌘/Ctrl-K to focus) and a full search page with filters.
- My List (add/remove/clear) persisted on-device and synced across tabs.
- Season switcher, rail scrolling, hero carousel (pauses on hover/focus; respects reduced motion).
- Web manifest (`/manifest.webmanifest`), maskable + Apple icons, theme colors and a minimal service worker
  that serves a branded offline page when a navigation fails.

## Known limitations
- Playback is not implemented; "Play" opens an explanatory dialog.
- Demo data only; no API, accounts or profiles (the avatar menu says so).
- The service worker provides an offline *fallback page*, not offline browsing.
- Artwork is inline SVG, which makes list pages HTML-heavy; image optimisation/lazy rendering is a later step.
- Filtering runs client-side over the in-memory demo catalogue; a real API would move it server-side.
- Upcoming titles can be saved to My List but have no reminders or notifications yet.
