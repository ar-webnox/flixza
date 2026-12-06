"use client";

import type { RefObject } from "react";
import { GENRES, type GenreSlug } from "@/lib/catalog";
import { AGE_OPTIONS, RATING_OPTIONS, STATUS_OPTIONS, type Filters } from "@/lib/discovery";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { MatchToggle } from "./GenreMultiSelect";

interface Props {
  dialogRef: RefObject<HTMLDialogElement | null>;
  filters: Filters;
  years: number[];
  genreCounts: Record<string, number>;
  total: number;
  lockGenres: boolean;
  onChange: (patch: Partial<Filters>) => void;
  onToggleGenre: (g: GenreSlug) => void;
  onClear: () => void;
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-line py-5 first:border-0 first:pt-0">
      <legend className="eyebrow mb-3 float-left w-full">{title}</legend>
      <div className="clear-both flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function Opt({ on, onClick, children, dim }: { on: boolean; onClick: () => void; children: React.ReactNode; dim?: boolean }) {
  return (
    <button type="button" className={cn("chip", dim && !on && "opacity-45")} aria-pressed={on} onClick={onClick}>
      {children}
    </button>
  );
}

/** Mobile bottom sheet exposing every filter. Changes apply live; the button just closes it. */
export function FilterSheet({ dialogRef, filters, years, genreCounts, total, lockGenres, onChange, onToggleGenre, onClear }: Props) {
  const close = () => dialogRef.current?.close();
  return (
    <dialog
      ref={dialogRef}
      className="flx-sheet"
      aria-label="Filters"
      onClick={(e) => {
        if (e.target === dialogRef.current) close();
      }}
    >
      <div className="flex items-center justify-between px-5 pb-3 pt-5">
        <h2 className="text-xl font-extrabold">Filters</h2>
        <button type="button" onClick={close} aria-label="Close filters" className="grid size-9 place-items-center rounded-full bg-surface-2 text-ink-soft">
          <Icon name="x" size={18} />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-4">
        {!lockGenres && (
          <Group title="Genre">
            {filters.genres.length > 1 && (
              <div className="mb-1 w-full"><MatchToggle match={filters.match} onMatch={(match) => onChange({ match })} /></div>
            )}
            {GENRES.map((g) => (
              <Opt key={g.slug} on={filters.genres.includes(g.slug)} dim={(genreCounts[g.slug] ?? 0) === 0} onClick={() => onToggleGenre(g.slug)}>
                {g.name}
                <span className="text-xs opacity-70">{genreCounts[g.slug] ?? 0}</span>
              </Opt>
            ))}
          </Group>
        )}
        <Group title="Release year">
          <Opt on={filters.year === null} onClick={() => onChange({ year: null })}>Any</Opt>
          {years.map((y) => <Opt key={y} on={filters.year === y} onClick={() => onChange({ year: y })}>{y}</Opt>)}
        </Group>
        <Group title="Minimum rating">
          {RATING_OPTIONS.map((o) => <Opt key={o.value} on={filters.rating === o.value} onClick={() => onChange({ rating: o.value })}>{o.value === 0 ? "Any" : o.label}</Opt>)}
        </Group>
        <Group title="Age rating">
          {AGE_OPTIONS.map((o) => <Opt key={o.value} on={filters.age === o.value} onClick={() => onChange({ age: o.value })}>{o.label}</Opt>)}
        </Group>
        <Group title="Availability">
          {STATUS_OPTIONS.map((o) => <Opt key={o.value} on={filters.status === o.value} onClick={() => onChange({ status: o.value })}>{o.label}</Opt>)}
        </Group>
      </div>

      <div className="flex gap-3 border-t border-line bg-surface px-5 py-4" style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}>
        <button type="button" className="btn btn-glass flex-1" onClick={onClear}>Clear all</button>
        <button type="button" className="btn btn-primary flex-[1.6]" onClick={close}>
          Show {total} {total === 1 ? "title" : "titles"}
        </button>
      </div>
    </dialog>
  );
}
