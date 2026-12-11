"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CATALOG, byPopular } from "@/lib/catalog";
import { PAGE_SIZE, SEARCH_SORT_OPTIONS, TYPE_OPTIONS, filtersToParams, matchesFilters, parseFilters, sortTitles, type Filters } from "@/lib/discovery";
import { matchingPeople, search, suggest, type SearchResult } from "@/lib/search";
import { recordSearch, useSearchHistory } from "@/lib/searchHistory";
import { useInfinite } from "@/lib/useInfinite";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { FilterBar, FilterSummary, clearFilters, filterChips } from "./FilterBar";
import { GenreTiles } from "./GenreTiles";
import { PosterCard } from "./PosterCard";

const IDEAS = ["Neon", "Space", "Detective", "Dragon", "Sea", "Radio", "Samurai"];
const BASE: Partial<Filters> = { sort: "relevance" };

export function SearchView() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const urlQ = params.get("q") ?? "";
  const [q, setQ] = useState(urlQ);
  const written = useRef(urlQ.trim());
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const history = useSearchHistory();

  // Adopt the URL when something else changes it (a header link, back/forward), but not our own writes.
  useEffect(() => {
    if (urlQ.trim() !== written.current) {
      written.current = urlQ.trim();
      setQ(urlQ);
    }
  }, [urlQ]);

  const filters = useMemo(() => parseFilters(params, BASE), [params]);
  const filtersRef = useRef(filters);
  useEffect(() => {
    filtersRef.current = filters;
  }, [filters]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const writeUrl = useCallback(
    (nextQ: string, f: Filters) => {
      const sp = filtersToParams(f, BASE);
      const t = nextQ.trim();
      if (t) sp.set("q", t);
      written.current = t;
      const qs = sp.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [router, pathname],
  );

  /** Typing updates results instantly; the URL follows after a short pause. */
  function onInput(v: string) {
    setQ(v);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => writeUrl(v, filtersRef.current), 200);
  }

  function setQuery(v: string) {
    clearTimeout(timer.current);
    setQ(v);
    writeUrl(v, filtersRef.current);
    if (v.trim()) recordSearch(v);
  }

  const update = (patch: Partial<Filters>) => {
    clearTimeout(timer.current);
    writeUrl(q, { ...filters, ...patch });
  };

  const trimmed = q.trim();
  const base = useMemo(() => search(trimmed), [trimmed]);
  const sug = useMemo(() => (trimmed ? suggest(trimmed) : null), [trimmed]);
  const people = useMemo(() => (trimmed ? matchingPeople(trimmed, 4).filter((p) => p.name.toLowerCase() !== trimmed.toLowerCase()) : []), [trimmed]);

  const typeCounts = useMemo(() => {
    const pool = base.filter((r) => matchesFilters(r.t, { ...filters, type: "all" }));
    return {
      all: pool.length,
      movie: pool.filter((r) => r.t.kind === "movie").length,
      series: pool.filter((r) => r.t.kind === "series").length,
      anime: pool.filter((r) => r.t.kind === "anime").length,
    };
  }, [base, filters]);

  const genreCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const r of base.filter((r) => matchesFilters(r.t, { ...filters, genres: [] }))) for (const g of r.t.genres) counts[g] = (counts[g] ?? 0) + 1;
    return counts;
  }, [base, filters]);

  const results = useMemo<SearchResult[]>(() => {
    const rows = base.filter((r) => matchesFilters(r.t, filters));
    if (filters.sort === "relevance") return rows;
    const order = new Map(sortTitles(rows.map((r) => r.t), filters.sort).map((t, i) => [t.id, i]));
    return [...rows].sort((a, b) => (order.get(a.t.id) ?? 0) - (order.get(b.t.id) ?? 0));
  }, [base, filters]);

  const sig = `${trimmed}|${filtersToParams(filters, BASE)}`;
  const { shown, more, loadMore, sentinel } = useInfinite(results, sig, PAGE_SIZE);
  const chips = filterChips(filters, update);
  const clearAll = () => clearFilters(filters, update);
  const showFix = sug?.didYouMean && (base.length === 0 || base[0].fuzzy);

  return (
    <div className="wrap">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          setQuery(q);
        }}
        className="mx-auto max-w-3xl"
      >
        <label htmlFor="page-search" className="sr-only">Search titles, people and genres</label>
        <div className="glass group flex h-14 items-center gap-3 rounded-full px-5 transition focus-within:border-violet focus-within:shadow-[0_0_0_5px_color-mix(in_oklab,var(--violet)_22%,transparent)] md:h-16">
          <Icon name="search" size={22} className="text-ink-mute transition group-focus-within:text-violet" />
          <input
            id="page-search"
            autoFocus
            value={q}
            onChange={(e) => onInput(e.target.value)}
            type="search"
            autoComplete="off"
            enterKeyHint="search"
            placeholder="Search titles, people, genres…"
            className="min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-ink-mute md:text-lg [&::-webkit-search-cancel-button]:hidden"
          />
          {q && (
            <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="grid size-8 place-items-center rounded-full bg-surface-2 text-ink-soft transition hover:text-ink">
              <Icon name="x" size={16} />
            </button>
          )}
        </div>
      </form>

      {trimmed ? (
        <div className="mt-8">
          {showFix && sug?.didYouMean && (
            <p className="mb-5 text-center text-sm text-ink-soft">
              Did you mean{" "}
              <button type="button" onClick={() => setQuery(sug.didYouMean as string)} className="font-extrabold text-violet hover:underline">
                {sug.didYouMean}
              </button>
              ?
            </p>
          )}

          {people.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
              <span className="eyebrow mr-1">People</span>
              {people.map((p) => (
                <Link key={p.name} href={p.href} className="chip">
                  {p.name}
                  <span className="text-xs font-medium opacity-70">{p.count}</span>
                </Link>
              ))}
            </div>
          )}

          <div className="no-scrollbar -mx-5 mb-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:justify-center md:px-0" role="group" aria-label="Content type">
            {TYPE_OPTIONS.map((t) => (
              <button key={t.value} type="button" className="chip h-11 px-5" aria-pressed={filters.type === t.value} onClick={() => update({ type: t.value })}>
                {t.label}
                <span className="text-xs font-medium opacity-70">{typeCounts[t.value === "all" ? "all" : t.value]}</span>
              </button>
            ))}
          </div>

          <FilterBar filters={filters} update={update} genreCounts={genreCounts} total={results.length} sortOptions={SEARCH_SORT_OPTIONS} />

          <FilterSummary chips={chips} onClear={clearAll}>
            {results.length} {results.length === 1 ? "result" : "results"} for &ldquo;{trimmed}&rdquo;
          </FilterSummary>

          {results.length ? (
            <>
              <ul
                className="poster-grid mt-6"
                data-testid="results"
                onClickCapture={(e) => {
                  if ((e.target as HTMLElement).closest("a")) recordSearch(trimmed);
                }}
              >
                {shown.map((r) => (
                  <li key={r.t.id}>
                    <PosterCard item={r.t} fluid note={r.reasons[0]} />
                  </li>
                ))}
              </ul>
              {more && (
                <div ref={sentinel} className="mt-12 flex flex-col items-center gap-3 text-center">
                  <p className="text-sm text-ink-mute" aria-live="polite">Showing {shown.length} of {results.length}</p>
                  <button type="button" className="btn btn-glass" onClick={loadMore}>
                    Load more
                    <Icon name="chevronDown" size={16} />
                  </button>
                </div>
              )}
            </>
          ) : base.length > 0 ? (
            <EmptyState icon="filter" title="No results with these filters" actions={<button type="button" className="btn btn-primary" onClick={clearAll}>Clear filters</button>}>
              There {base.length === 1 ? "is 1 match" : `are ${base.length} matches`} for &ldquo;{trimmed}&rdquo; without them.
            </EmptyState>
          ) : (
            <EmptyState
              icon="search"
              title={`No matches for “${trimmed}”`}
              actions={
                <>
                  <Link href="/genres" className="btn btn-primary">Browse genres</Link>
                  <Link href="/explore" className="btn btn-glass">Explore everything</Link>
                </>
              }
            >
              Check the spelling or search a title, a cast name, a studio or a genre. Try one of these:
              <span className="mt-4 flex flex-wrap justify-center gap-2">
                {IDEAS.slice(0, 4).map((s) => (
                  <button key={s} type="button" className="chip" onClick={() => setQuery(s)}>{s}</button>
                ))}
              </span>
            </EmptyState>
          )}
        </div>
      ) : (
        <div className="mt-12 grid gap-14">
          {history.items.length > 0 && (
            <div className="text-center">
              <div className="mb-4 flex items-center justify-center gap-3">
                <p className="eyebrow">Recent searches</p>
                <button type="button" onClick={history.clear} className="text-xs font-bold text-violet hover:underline">Clear</button>
              </div>
              <ul className="flex flex-wrap justify-center gap-2.5">
                {history.items.map((s) => (
                  <li key={s} className="chip h-10 pr-1.5">
                    <button type="button" className="flex items-center gap-2" onClick={() => setQuery(s)}>
                      <Icon name="history" size={14} />
                      {s}
                    </button>
                    <button type="button" aria-label={`Remove ${s} from recent searches`} onClick={() => history.remove(s)} className="grid size-6 place-items-center rounded-full text-ink-mute transition hover:bg-surface-2 hover:text-ink">
                      <Icon name="x" size={12} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="text-center">
            <p className="eyebrow mb-4 justify-center">Try searching for</p>
            <div className="flex flex-wrap justify-center gap-2.5">
              {IDEAS.map((s) => <button key={s} type="button" className="chip" onClick={() => setQuery(s)}><Icon name="search" size={14} />{s}</button>)}
            </div>
          </div>
          <div>
            <h2 className="mb-5 text-xl font-extrabold md:text-2xl">Browse by genre</h2>
            <GenreTiles />
          </div>
          <div>
            <h2 className="mb-5 text-xl font-extrabold md:text-2xl">Popular right now</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 md:gap-x-5 lg:grid-cols-6">
              {byPopular(CATALOG).slice(0, 6).map((t) => <li key={t.id}><PosterCard item={t} fluid /></li>)}
            </ul>
            <p className="mt-6 text-center text-sm text-ink-mute">
              Or head to <Link href="/genres" className="font-semibold text-violet hover:underline">all genres</Link>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
