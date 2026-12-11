"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { genreName, type GenreSlug } from "@/lib/catalog";
import {
  AGE_OPTIONS,
  RATING_OPTIONS,
  STATUS_OPTIONS,
  activeFilterCount,
  yearOptions,
  type Filters,
} from "@/lib/discovery";
import { Icon } from "@/components/ui/Icon";
import { Select } from "@/components/ui/Select";
import { FilterSheet } from "./FilterSheet";
import { GenreMultiSelect } from "./GenreMultiSelect";

const YEARS = yearOptions();

export interface FilterChip {
  key: string;
  label: string;
  remove: () => void;
}

interface SortOption {
  value: Filters["sort"];
  label: string;
  hint: string;
}

interface BarProps {
  filters: Filters;
  update: (patch: Partial<Filters>) => void;
  genreCounts: Record<string, number>;
  total: number;
  lockGenres?: boolean;
  sortOptions: SortOption[];
}

/** Clears every narrowing filter (keeps type, sort and any locked genres). */
export function clearFilters(filters: Filters, update: (patch: Partial<Filters>) => void, lockGenres?: boolean) {
  update({ genres: lockGenres ? filters.genres : [], match: "any", year: null, rating: 0, age: "all", status: "all" });
}

/** One removable chip per active narrowing filter. */
export function filterChips(filters: Filters, update: (patch: Partial<Filters>) => void, lockGenres?: boolean): FilterChip[] {
  const chips: FilterChip[] = [];
  if (!lockGenres)
    for (const g of filters.genres) chips.push({ key: `g-${g}`, label: genreName(g), remove: () => update({ genres: filters.genres.filter((x) => x !== g) }) });
  if (filters.year !== null) chips.push({ key: "year", label: String(filters.year), remove: () => update({ year: null }) });
  if (filters.rating > 0) chips.push({ key: "rating", label: `${filters.rating.toFixed(1)}+ rating`, remove: () => update({ rating: 0 }) });
  if (filters.age !== "all") chips.push({ key: "age", label: AGE_OPTIONS.find((o) => o.value === filters.age)?.label ?? filters.age, remove: () => update({ age: "all" }) });
  if (filters.status !== "all") chips.push({ key: "status", label: STATUS_OPTIONS.find((o) => o.value === filters.status)?.label ?? filters.status, remove: () => update({ status: "all" }) });
  return chips;
}

/** Result count, active-filter chips and "Clear all". `children` is the leading status text. */
export function FilterSummary({ children, chips, onClear }: { children: ReactNode; chips: FilterChip[]; onClear: () => void }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
      <p className="text-sm font-semibold text-ink-soft" role="status" aria-live="polite">
        {children}
      </p>
      {chips.map((c) => (
        <button key={c.key} type="button" onClick={c.remove} className="chip h-8 gap-1.5 pl-3 pr-2 text-xs" data-active="true" aria-label={`Remove filter ${c.label}`}>
          {c.label}
          <Icon name="x" size={13} strokeWidth={2.4} />
        </button>
      ))}
      {chips.length > 0 && (
        <button type="button" onClick={onClear} className="text-xs font-bold text-accent hover:underline">Clear all</button>
      )}
    </div>
  );
}

/**
 * The sticky filter toolbar: dropdowns on desktop, a bottom sheet on phones.
 * Shared by the Explorer and the Search page so both behave identically.
 */
export function FilterBar({ filters, update, genreCounts, total, lockGenres, sortOptions }: BarProps) {
  const sheet = useRef<HTMLDialogElement>(null);

  const toggleGenre = (g: GenreSlug) =>
    update({ genres: filters.genres.includes(g) ? filters.genres.filter((x) => x !== g) : [...filters.genres, g] });
  const clearAll = () => clearFilters(filters, update, lockGenres);
  const filterCount = activeFilterCount(filters, lockGenres ? { genres: filters.genres } : {});
  const yearOpts = [{ value: 0, label: "Any year" }, ...YEARS.map((y) => ({ value: y, label: String(y) }))];

  return (
    <>
      <div className="glass sticky top-[4.5rem] z-30 rounded-2xl p-2.5 md:top-[5.25rem]">
        <div className="hidden flex-wrap items-center gap-2 md:flex">
          {!lockGenres && (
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
          <Select label="Sort" icon="sliders" value={filters.sort} options={sortOptions} onChange={(sort) => update({ sort })} align="right" className="ml-auto" panelClassName="w-72" />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button type="button" className="chip h-10 flex-1 justify-center" onClick={() => sheet.current?.showModal()} aria-haspopup="dialog">
            <Icon name="filter" size={16} />
            Filters
            {filterCount > 0 && <span className="grid min-w-5 place-items-center rounded-full bg-accent px-1.5 text-[0.65rem] font-bold leading-5 text-on-accent">{filterCount}</span>}
          </button>
          <Select label="Sort" value={filters.sort} options={sortOptions} onChange={(sort) => update({ sort })} align="right" className="min-w-0 flex-1" panelClassName="w-72 max-w-[85vw]" />
        </div>
      </div>

      <FilterSheet
        dialogRef={sheet}
        filters={filters}
        years={YEARS}
        genreCounts={genreCounts}
        total={total}
        lockGenres={Boolean(lockGenres)}
        onChange={update}
        onToggleGenre={toggleGenre}
        onClear={clearAll}
      />
    </>
  );
}
