import {
  CATALOG,
  GENRES,
  isUpcoming,
  type GenreSlug,
  type Kind,
  type Title,
} from "./catalog";

/** Titles revealed per "page" of infinite loading. */
export const PAGE_SIZE = 18;

/* ───────────────────────── Filter model ───────────────────────── */

export type TypeFilter = Kind | "all";
export type SortKey = "popular" | "trending" | "top" | "newest" | "added" | "soonest" | "az" | "za" | "relevance";
export type AgeGroup = "all" | "family" | "teen" | "mature";
export type StatusFilter = "all" | "available" | "upcoming";
export type MatchMode = "any" | "all";

export interface Filters {
  type: TypeFilter;
  genres: GenreSlug[];
  match: MatchMode;
  /** Release year or null for any. */
  year: number | null;
  /** Minimum score (0 = any). */
  rating: number;
  age: AgeGroup;
  status: StatusFilter;
  sort: SortKey;
}

export const DEFAULT_FILTERS: Filters = {
  type: "all",
  genres: [],
  match: "any",
  year: null,
  rating: 0,
  age: "all",
  status: "all",
  sort: "popular",
};

export const SORT_OPTIONS: Array<{ value: SortKey; label: string; hint: string }> = [
  { value: "popular", label: "Most popular", hint: "What everyone is watching" },
  { value: "trending", label: "Trending now", hint: "Rising this week" },
  { value: "top", label: "Top rated", hint: "Highest score first" },
  { value: "newest", label: "Newest release", hint: "Latest release date" },
  { value: "added", label: "Recently added", hint: "New to FLIXZA" },
  { value: "soonest", label: "Releasing soonest", hint: "Next up first" },
  { value: "az", label: "Title A to Z", hint: "Alphabetical" },
  { value: "za", label: "Title Z to A", hint: "Reverse alphabetical" },
];

/** Sort choices on the search page. "Relevance" keeps the engine's ranking. */
export const SEARCH_SORT_OPTIONS: Array<{ value: SortKey; label: string; hint: string }> = [
  { value: "relevance", label: "Best match", hint: "Most relevant first" },
  ...SORT_OPTIONS.filter((o) => ["popular", "top", "newest", "az"].includes(o.value)),
];

export const TYPE_OPTIONS: Array<{ value: TypeFilter; label: string }> = [
  { value: "all", label: "All" },
  { value: "movie", label: "Movies" },
  { value: "series", label: "TV Shows" },
  { value: "anime", label: "Anime" },
];

export const RATING_OPTIONS = [
  { value: 0, label: "Any rating" },
  { value: 7, label: "7.0 and up" },
  { value: 7.5, label: "7.5 and up" },
  { value: 8, label: "8.0 and up" },
  { value: 8.5, label: "8.5 and up" },
];

export const AGE_OPTIONS: Array<{ value: AgeGroup; label: string; hint: string }> = [
  { value: "all", label: "All ages", hint: "Any maturity" },
  { value: "family", label: "Family", hint: "G, PG, TV-Y7, TV-PG" },
  { value: "teen", label: "Teen", hint: "PG-13, TV-14" },
  { value: "mature", label: "Mature", hint: "R, TV-MA" },
];

export const STATUS_OPTIONS: Array<{ value: StatusFilter; label: string }> = [
  { value: "all", label: "Everything" },
  { value: "available", label: "Available now" },
  { value: "upcoming", label: "Coming soon" },
];

/** Release years present in the catalogue, newest first. */
export function yearOptions(pool: readonly Title[] = CATALOG): number[] {
  return [...new Set(pool.map((t) => t.year))].sort((a, b) => b - a);
}

export function ageGroupOf(maturity: string): AgeGroup | "unrated" {
  if (["G", "PG", "TV-Y", "TV-Y7", "TV-G", "TV-PG"].includes(maturity)) return "family";
  if (["PG-13", "TV-14"].includes(maturity)) return "teen";
  if (["R", "TV-MA"].includes(maturity)) return "mature";
  return "unrated";
}

/* ───────────────────────── Filtering & sorting ───────────────────────── */

/** Whether a title passes every narrowing filter (type, genre, year, rating, age, availability). */
export function matchesFilters(t: Title, f: Filters): boolean {
  if (f.type !== "all" && t.kind !== f.type) return false;
  if (f.genres.length) {
    const hit = f.match === "all" ? f.genres.every((g) => t.genres.includes(g)) : f.genres.some((g) => t.genres.includes(g));
    if (!hit) return false;
  }
  if (f.year !== null && t.year !== f.year) return false;
  if (f.rating > 0 && t.score < f.rating) return false;
  if (f.age !== "all" && ageGroupOf(t.maturity) !== f.age) return false;
  if (f.status === "available" && isUpcoming(t)) return false;
  if (f.status === "upcoming" && !isUpcoming(t)) return false;
  return true;
}

export function applyFilters(pool: readonly Title[], f: Filters): Title[] {
  return sortTitles(pool.filter((t) => matchesFilters(t, f)), f.sort);
}

export function sortTitles(items: readonly Title[], sort: SortKey): Title[] {
  const list = [...items];
  const byTitle = (a: Title, b: Title) => a.title.localeCompare(b.title);
  switch (sort) {
    case "relevance": return list;
    case "popular": return list.sort((a, b) => b.popularity - a.popularity || byTitle(a, b));
    case "trending": return list.sort((a, b) => b.trend - a.trend || b.popularity - a.popularity);
    case "top": return list.sort((a, b) => b.score - a.score || b.popularity - a.popularity);
    case "newest": return list.sort((a, b) => b.released.localeCompare(a.released) || byTitle(a, b));
    case "added": return list.sort((a, b) => b.added.localeCompare(a.added) || byTitle(a, b));
    case "soonest": return list.sort((a, b) => a.released.localeCompare(b.released) || byTitle(a, b));
    case "az": return list.sort(byTitle);
    case "za": return list.sort((a, b) => byTitle(b, a));
  }
}

/* ───────────────────────── URL <-> filters ───────────────────────── */

interface ParamSource {
  get(name: string): string | null;
}

const SORTS = new Set<string>([...SORT_OPTIONS.map((o) => o.value), "relevance"]);
const GENRE_SLUGS = new Set<string>(GENRES.map((g) => g.slug));

/** Parse and validate filters from URL params. Unknown or malformed values fall back to defaults. */
export function parseFilters(sp: ParamSource, base: Partial<Filters> = {}): Filters {
  const d: Filters = { ...DEFAULT_FILTERS, ...base };
  const type = sp.get("type");
  const sort = sp.get("sort");
  const year = Number(sp.get("year"));
  const rating = Number(sp.get("rating"));
  const age = sp.get("age");
  const status = sp.get("status");
  const genres = (sp.get("genre") ?? "")
    .split(",")
    .filter((g): g is GenreSlug => GENRE_SLUGS.has(g));

  return {
    type: type === "movie" || type === "series" || type === "anime" || type === "all" ? type : d.type,
    genres: genres.length ? [...new Set(genres)] : d.genres,
    match: sp.get("match") === "all" ? "all" : sp.get("match") === "any" ? "any" : d.match,
    year: Number.isInteger(year) && year > 1900 && year < 2100 ? year : d.year,
    rating: RATING_OPTIONS.some((o) => o.value === rating) ? rating : d.rating,
    age: age === "family" || age === "teen" || age === "mature" || age === "all" ? age : d.age,
    status: status === "available" || status === "upcoming" || status === "all" ? status : d.status,
    sort: sort && SORTS.has(sort) ? (sort as SortKey) : d.sort,
  };
}

/** Serialise only values that differ from the base, keeping shareable URLs short. */
export function filtersToParams(f: Filters, base: Partial<Filters> = {}): URLSearchParams {
  const d: Filters = { ...DEFAULT_FILTERS, ...base };
  const sp = new URLSearchParams();
  if (f.type !== d.type) sp.set("type", f.type);
  if (f.genres.length && f.genres.join() !== d.genres.join()) sp.set("genre", f.genres.join(","));
  if (f.genres.length > 1 && f.match !== d.match) sp.set("match", f.match);
  if (f.year !== d.year && f.year !== null) sp.set("year", String(f.year));
  if (f.rating !== d.rating) sp.set("rating", String(f.rating));
  if (f.age !== d.age) sp.set("age", f.age);
  if (f.status !== d.status) sp.set("status", f.status);
  if (f.sort !== d.sort) sp.set("sort", f.sort);
  return sp;
}

/** Number of narrowing filters in play (type and sort are shown separately). */
export function activeFilterCount(f: Filters, locked: Partial<Filters> = {}): number {
  let n = 0;
  if (f.genres.length && !locked.genres) n += f.genres.length;
  if (f.year !== null) n++;
  if (f.rating > 0) n++;
  if (f.age !== "all") n++;
  if (f.status !== "all") n++;
  return n;
}

/* ───────────────────────── Section selectors ───────────────────────── */

const within = (kind?: Kind) => (t: Title) => !kind || t.kind === kind;

export const sectionTrending = (kind?: Kind, limit = 14): Title[] =>
  sortTitles(CATALOG.filter((t) => within(kind)(t) && !isUpcoming(t)), "trending").slice(0, limit);

export const sectionPopular = (kind?: Kind, limit = 14): Title[] =>
  sortTitles(CATALOG.filter((t) => within(kind)(t) && !isUpcoming(t)), "popular").slice(0, limit);

export const sectionTopRated = (kind?: Kind, limit = 14): Title[] =>
  sortTitles(CATALOG.filter((t) => within(kind)(t) && !isUpcoming(t)), "top").slice(0, limit);

export const sectionUpcoming = (kind?: Kind, limit = 14): Title[] =>
  sortTitles(CATALOG.filter((t) => within(kind)(t) && isUpcoming(t)), "soonest").slice(0, limit);

export const sectionRecent = (kind?: Kind, limit = 14): Title[] =>
  sortTitles(CATALOG.filter((t) => within(kind)(t) && !isUpcoming(t)), "added").slice(0, limit);

/** Per-kind and total counts for a genre, optionally restricted to one type. */
export function genreStats(slug: GenreSlug, type: TypeFilter = "all") {
  const pool = CATALOG.filter((t) => t.genres.includes(slug) && (type === "all" || t.kind === type));
  return {
    total: pool.length,
    movie: pool.filter((t) => t.kind === "movie").length,
    series: pool.filter((t) => t.kind === "series").length,
    anime: pool.filter((t) => t.kind === "anime").length,
    top: sortTitles(pool, "popular").slice(0, 3),
  };
}

/** Genres that most often share titles with `slug`. */
export function relatedGenres(slug: GenreSlug, limit = 6): GenreSlug[] {
  const tally = new Map<GenreSlug, number>();
  for (const t of CATALOG) {
    if (!t.genres.includes(slug)) continue;
    for (const g of t.genres) if (g !== slug) tally.set(g, (tally.get(g) ?? 0) + 1);
  }
  return [...tally.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit).map(([g]) => g);
}

export const KIND_PATH: Record<Kind, string> = { movie: "/movies", series: "/tv", anime: "/anime" };
export const KIND_NOUN: Record<Kind | "all", string> = { movie: "movies", series: "TV shows", anime: "anime", all: "titles" };
