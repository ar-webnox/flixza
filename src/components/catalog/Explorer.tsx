"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CATALOG, genreName, type GenreSlug } from "@/lib/catalog";
import {
  AGE_OPTIONS,
  PAGE_SIZE,
  RATING_OPTIONS,
  SORT_OPTIONS,
  STATUS_OPTIONS,
  TYPE_OPTIONS,
  activeFilterCount,
  applyFilters,
  filtersToParams,
  parseFilters,
  yearOptions,
  type Filters,
} from "@/lib/discovery";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { Select } from "@/components/ui/Select";
import { FilterSheet } from "./FilterSheet";
import { GenreMultiSelect } from "./GenreMultiSelect";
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

const YEARS = yearOptions();

/**
 * The discovery engine UI: filters, sorting and infinite loading.
 * State lives in the URL (shareable, back/forward friendly); results are computed client-side.
 */
export function Explorer({ base = {}, lock = {}, showTypeTabs = false, heading, pageSize = PAGE_SIZE, id = "browse" }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const sheet = useRef<HTMLDialogElement>(null);
  const baseKey = JSON.stringify(base);

  const filters = useMemo<Filters>(() => {
    const f = parseFilters(sp, base);
    return { ...f, ...(lock.type ? { type: base.type ?? "all" } : null), ...(lock.genres ? { genres: base.genres ?? [] } : null) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sp, baseKey, lock.type, lock.genres]);

  const update = useCallback(
    (patch: Partial<Filters>) => {
      const next = { ...filters, ...patch };
      const qs = filtersToParams(next, base).toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filters, baseKey, pathname, router],
  );

  const toggleGenre = (g: GenreSlug) =>
    update({ genres: filters.genres.includes(g) ? filters.genres.filter((x) => x !== g) : [...filters.genres, g] });

  const clearAll = () =>
    update({ genres: lock.genres ? filters.genres : [], match: "any", year: null, rating: 0, age: "all", status: "all" });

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

  /* ── infinite loading ── */
  const sig = filtersToParams(filters).toString();
  const [pg, setPg] = useState({ sig, n: pageSize });
  const visible = pg.sig === sig ? pg.n : pageSize;
  const shown = results.slice(0, visible);
  const more = results.length > visible;
  const loadMore = useCallback(() => setPg({ sig, n: visible + pageSize }), [sig, visible, pageSize]);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sentinel.current;
    if (!el || !more) return;
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && loadMore(), { rootMargin: "700px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [more, loadMore]);

  /* ── active filter chips ── */
  const chips: Array<{ key: string; label: string; remove: () => void }> = [];
  if (!lock.genres)
    for (const g of filters.genres) chips.push({ key: `g-${g}`, label: genreName(g), remove: () => update({ genres: filters.genres.filter((x) => x !== g) }) });
  if (filters.year !== null) chips.push({ key: "year", label: String(filters.year), remove: () => update({ year: null }) });
  if (filters.rating > 0) chips.push({ key: "rating", label: `${filters.rating.toFixed(1)}+ rating`, remove: () => update({ rating: 0 }) });
  if (filters.age !== "all") chips.push({ key: "age", label: AGE_OPTIONS.find((o) => o.value === filters.age)?.label ?? filters.age, remove: () => update({ age: "all" }) });
  if (filters.status !== "all") chips.push({ key: "status", label: STATUS_OPTIONS.find((o) => o.value === filters.status)?.label ?? filters.status, remove: () => update({ status: "all" }) });

  const filterCount = activeFilterCount(filters, lock.genres ? { genres: filters.genres } : {});
  const sortLabel = SORT_OPTIONS.find((o) => o.value === filters.sort)?.label ?? "";

  const yearOpts = [{ value: 0, label: "Any year" }, ...YEARS.map((y) => ({ value: y, label: String(y) }))];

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

      {/* Toolbar */}
      <div className="glass sticky top-[4.5rem] z-30 rounded-2xl p-2.5 md:top-[5.25rem]">
        <div className="hidden flex-wrap items-center gap-2 md:flex">
          {!lock.genres && (
            <GenreMultiSelect
              selected={filters.genres}
              match={filters.match}
              counts={genreCounts}
              onToggle={toggleGenre}
              onMatch={(match) => update({ match })}
              onClear={() => update({ genres: [] })}
            />
          )}
          <Select label="Year" value={filters.year ?? 0} options={yearOpts} active={filters.year !== null} onChange={(v) => update({ year: v === 0 ? null : Number(v) })} />
          <Select label="Rating" value={filters.rating} options={RATING_OPTIONS} active={filters.rating > 0} onChange={(rating) => update({ rating: Number(rating) })} />
          <Select label="Age" value={filters.age} options={AGE_OPTIONS} active={filters.age !== "all"} onChange={(age) => update({ age })} />
          <Select label="Status" value={filters.status} options={STATUS_OPTIONS} active={filters.status !== "all"} onChange={(status) => update({ status })} />
          <Select label="Sort" icon="sliders" value={filters.sort} options={SORT_OPTIONS} onChange={(sort) => update({ sort })} align="right" className="ml-auto" panelClassName="w-72" />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button type="button" className="chip h-10 flex-1 justify-center" onClick={() => sheet.current?.showModal()} aria-haspopup="dialog">
            <Icon name="filter" size={16} />
            Filters
            {filterCount > 0 && <span className="grid min-w-5 place-items-center rounded-full bg-violet px-1.5 text-[0.65rem] font-bold leading-5 text-white">{filterCount}</span>}
          </button>
          <Select label="Sort" value={filters.sort} options={SORT_OPTIONS} onChange={(sort) => update({ sort })} align="right" className="min-w-0 flex-1" panelClassName="w-72 max-w-[85vw]" />
        </div>
      </div>

      {/* Summary + active chips */}
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="text-sm font-semibold text-ink-soft" role="status" aria-live="polite">
          {results.length} {results.length === 1 ? "title" : "titles"}
          <span className="text-ink-mute"> · {sortLabel}</span>
        </p>
        {chips.map((c) => (
          <button key={c.key} type="button" onClick={c.remove} className="chip h-8 gap-1.5 pl-3 pr-2 text-xs" data-active="true" aria-label={`Remove filter ${c.label}`}>
            {c.label}
            <Icon name="x" size={13} strokeWidth={2.4} />
          </button>
        ))}
        {chips.length > 0 && (
          <button type="button" onClick={clearAll} className="text-xs font-bold text-violet hover:underline">Clear all</button>
        )}
      </div>

      {/* Results */}
      {results.length ? (
        <>
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 md:grid-cols-4 md:gap-x-5 lg:grid-cols-5 xl:grid-cols-6" data-testid="results">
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
        <div className="mx-auto max-w-md py-16 text-center">
          <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-surface-2 text-ink-mute"><Icon name="filter" size={26} /></div>
          <h3 className="text-xl font-extrabold">Nothing matches these filters</h3>
          <p className="mt-2 text-ink-soft">Loosen a filter or two and the results will come back.</p>
          <button type="button" className={cn("btn btn-primary mt-6")} onClick={clearAll}>Clear filters</button>
        </div>
      )}

      <FilterSheet
        dialogRef={sheet}
        filters={filters}
        years={YEARS}
        genreCounts={genreCounts}
        total={results.length}
        lockGenres={Boolean(lock.genres)}
        onChange={update}
        onToggleGenre={toggleGenre}
        onClear={clearAll}
      />
    </section>
  );
}
