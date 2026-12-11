"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";
import { CATALOG } from "@/lib/catalog";
import {
  PAGE_SIZE,
  SORT_OPTIONS,
  TYPE_OPTIONS,
  applyFilters,
  filtersToParams,
  parseFilters,
  type Filters,
} from "@/lib/discovery";
import { usePrefs } from "@/lib/prefs";
import { useInfinite } from "@/lib/useInfinite";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { FilterBar, FilterSummary, clearFilters, filterChips } from "./FilterBar";
import { PosterCard } from "./PosterCard";

interface Props {
  /** Defaults applied when the URL has no value, e.g. { type: "movie" } on /movies. */
  base?: Partial<Filters>;
  /** Hide and pin the corresponding control to its base value. */
  lock?: { type?: boolean; genres?: boolean };
  showTypeTabs?: boolean;
  heading?: { eyebrow: string; title: string };
  pageSize?: number;
  id?: string;
}

/**
 * The discovery engine UI: filters, sorting and infinite loading.
 * State lives in the URL (shareable, back/forward friendly); results are computed client-side.
 * The viewer's default-sort preference applies whenever the URL does not choose a sort.
 */
export function Explorer({ base = {}, lock = {}, showTypeTabs = false, heading, pageSize = PAGE_SIZE, id = "browse" }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const { prefs } = usePrefs();
  const eff: Partial<Filters> = { ...base, sort: base.sort ?? prefs.defaultSort };
  const effKey = JSON.stringify(eff);

  const filters = useMemo<Filters>(() => {
    const f = parseFilters(sp, eff);
    const sort = f.sort === "relevance" ? (eff.sort ?? "popular") : f.sort;
    return { ...f, sort, ...(lock.type ? { type: base.type ?? "all" } : null), ...(lock.genres ? { genres: base.genres ?? [] } : null) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sp, effKey, lock.type, lock.genres]);

  const update = useCallback(
    (patch: Partial<Filters>) => {
      const next = { ...filters, ...patch };
      const qs = filtersToParams(next, eff).toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filters, effKey, pathname, router],
  );

  /* ── derived data ── */
  const results = useMemo(() => applyFilters(CATALOG, filters), [filters]);

  const typeCounts = useMemo(() => {
    const pool = applyFilters(CATALOG, { ...filters, type: "all" });
    return {
      all: pool.length,
      movie: pool.filter((t) => t.kind === "movie").length,
      series: pool.filter((t) => t.kind === "series").length,
      anime: pool.filter((t) => t.kind === "anime").length,
    };
  }, [filters]);

  const genreCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const t of applyFilters(CATALOG, { ...filters, genres: [] })) for (const g of t.genres) counts[g] = (counts[g] ?? 0) + 1;
    return counts;
  }, [filters]);

  const sig = filtersToParams(filters).toString();
  const { shown, more, loadMore, sentinel } = useInfinite(results, sig, pageSize);

  const chips = filterChips(filters, update, lock.genres);
  const clearAll = () => clearFilters(filters, update, lock.genres);
  const sortLabel = SORT_OPTIONS.find((o) => o.value === filters.sort)?.label ?? "";

  return (
    <section id={id} className="wrap scroll-mt-24" aria-label="Browse all titles">
      {heading && (
        <div className="mb-6">
          <p className="eyebrow mb-1.5 text-violet">{heading.eyebrow}</p>
          <h2 className="text-2xl font-extrabold md:text-3xl">{heading.title}</h2>
        </div>
      )}

      {showTypeTabs && !lock.type && (
        <div className="no-scrollbar -mx-5 mb-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0" role="group" aria-label="Content type">
          {TYPE_OPTIONS.map((t) => (
            <button key={t.value} type="button" className="chip h-11 px-5" aria-pressed={filters.type === t.value} onClick={() => update({ type: t.value })}>
              {t.label}
              <span className="text-xs font-medium opacity-70">{typeCounts[t.value === "all" ? "all" : t.value]}</span>
            </button>
          ))}
        </div>
      )}

      <FilterBar filters={filters} update={update} genreCounts={genreCounts} total={results.length} lockGenres={lock.genres} sortOptions={SORT_OPTIONS} />

      <FilterSummary chips={chips} onClear={clearAll}>
        {results.length} {results.length === 1 ? "title" : "titles"}
        <span className="text-ink-mute"> · {sortLabel}</span>
      </FilterSummary>

      {results.length ? (
        <>
          <ul className="poster-grid mt-6" data-testid="results">
            {shown.map((t, i) => (
              <li key={t.id} className="anim-up" style={{ animationDelay: `${Math.min(i % pageSize, 12) * 30}ms` }}>
                <PosterCard item={t} fluid />
              </li>
            ))}
          </ul>
          <div ref={sentinel} className="mt-12 flex flex-col items-center gap-3 text-center">
            <p className="text-sm text-ink-mute" aria-live="polite">
              Showing {shown.length} of {results.length}
            </p>
            {more ? (
              <button type="button" className="btn btn-glass" onClick={loadMore}>
                Load more
                <Icon name="chevronDown" size={16} />
              </button>
            ) : (
              results.length > pageSize && <p className="text-sm font-semibold text-ink-soft">You have seen every match.</p>
            )}
          </div>
        </>
      ) : (
        <EmptyState icon="filter" title="Nothing matches these filters" actions={<button type="button" className="btn btn-primary" onClick={clearAll}>Clear filters</button>}>
          Loosen a filter or two and the results will come back.
        </EmptyState>
      )}
    </section>
  );
}
