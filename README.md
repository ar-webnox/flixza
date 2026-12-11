# FLIXZA – Step 04: Search, Library & Preferences

Premium movie, TV and anime discovery. Design language: **NEON PULSE**
(electric violet · subtle magenta · controlled cyan, on a cinematic dark theme with a matching light theme).

> Step 01 was the brand + UI foundation, Step 02 the discovery experience, Step 03 the title details, Step 04 search, library and preferences.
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
`/my-list` (library) · `/search` · `/settings` · `/movie/[slug]` · `/tv/[slug]` (series and anime) · custom 404.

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

## Search, library and preferences (Step 04)
- **Instant search** (`src/lib/search.ts`): ranked matching across titles, cast, crew, studios, genres, formats,
  years and synopsis text. Every word must match, prefixes count, accents are ignored and small typos are forgiven
  ("neon meridan", "skyforge acadmy"). Typical queries cost well under a millisecond.
- **Header suggestions**: grouped Titles, People and Genres with highlighted matches and a reason line
  ("Cast: Tamsin Rhodes"), "Did you mean", recent searches (removable) and trending ideas on an empty field.
  Arrow keys, Enter, Delete (on a recent search), Escape, `/` and Ctrl/Cmd+K all work.
- **Search page**: results appear as you type and the query and filters live in the URL. Filter by type
  (movies, TV shows, anime), genres (any or all), year, rating, age and availability and sort by best match,
  popular, top rated, newest or A to Z. A People strip links to everyone matching the query.
- **My Library** (`/my-list`): tabs for **My List** (watchlist), **Favorites** and **Recently viewed**, each with
  counts, type filters, sorting and a two-step Clear. Cards carry a bookmark and a heart; every change shows a
  toast with **Undo**. Saved lists from earlier steps keep working (same storage key).
- **Preferences** (`/settings`): theme, poster density, hover previews, default sort, hero autoplay, remember
  history and searches, per-type data counts with clear buttons, reset and clear everything. Display preferences
  are applied before first paint, so there is no flash.
- **States**: shared empty states, loading skeletons (`loading.tsx` and Suspense fallbacks), a route error
  boundary (`error.tsx`) and `global-error.tsx`. If the browser blocks storage the app keeps working for the
  session and says so, instead of failing silently.

All personal data is stored in this browser under `flixza:*` keys, validated on read (corrupt values fall back
to defaults) and synced between tabs. Nothing leaves the device.

## Details pages (Step 03)
`/movie/[slug]` and `/tv/[slug]` (series and anime) share one layout:
- Cinematic backdrop and poster, title, tagline, score, age rating, release year, runtime or seasons, genres.
- Sticky section nav with scroll-spy: Overview, Episodes, Cast & crew, Similar, Recommended.
- Rating panel (score ring, audience and critics bars; demo values) or a premiere countdown for unreleased titles.
- Cast cards with roles and key crew. Every name opens a search for that person, so credits are real links.
- **Similar titles** (shared genres, format, studio), **More from the cast** (shared cast members) and
  **You might also like** (broader, cross-format picks that never repeat the similar rail).
- **Series and anime**: season tabs (arrow keys, Home/End), season stats and air dates, a Start/Continue
  watching card, episode cards with synopsis, runtime, finale and "Airs 11 Dec" states and watched tracking
  (per episode or whole season, saved on this device). Unaired episodes are disabled, never faked.

### Trailers
FLIXZA does not host or download video. Every title in the demo catalogue is fictional, so none has a
licensed trailer and none is shown. Two paths exist:
- **Watch teaser** (default): an in-app animated teaser built from the title's key art and credits. It is
  labelled as a teaser and uses no third-party media.
- **Watch trailer**: appears only for a title that carries valid `trailer` metadata. Playback uses the
  provider's official embed (YouTube privacy-enhanced mode or Vimeo with Do Not Track) and nothing from the
  provider loads until the viewer clicks "Load trailer". Ids are validated (`src/lib/trailers.ts`).

To attach a trailer you are licensed to embed, add it to a title in `src/lib/catalog.ts`:
```ts
trailer: { provider: "youtube", id: "<11-character id>", credit: "Rights holder name" }
```
Confirm the video allows embedding and that you may show it before adding it.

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
                    GenreDirectory, CollectionTiles, KindPage, FilterBar, SearchView, LibraryView
  details/          TitleDetails, Episodes, DetailsNav, RatingPanel, CastCrew,
                    TrailerButton, TeaserDialog, TrailerDialog
  ui/               Icon set, procedural Artwork, Popover, ThemeSwitcher, buttons
src/lib/            catalog (demo data), search (engine, suggestions, highlighting), discovery (filters, sorts, URL params, sections),
                    episodes (seasons, air dates, next up), people (cast and crew), recommend, ratings,
                    trailers (safe embed URLs), storage (persisted stores), prefs, myList, favorites,
                    viewHistory, searchHistory, watched, toast, themeScript,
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
- Episode titles and synopses, crew beyond the first credit and audience/critic percentages are generated placeholders.
- No fictional title has a real trailer. The provider embed path is built and tested but ships with no data.
- Watched progress, lists, favorites, history and preferences are stored in the browser only; there is no sync across devices.
- Search runs in the browser over the in-memory demo catalogue; a real API would move ranking server-side.
