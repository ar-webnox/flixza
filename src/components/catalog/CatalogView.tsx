"use client";

import { useMemo, useState } from "react";
import { GENRES, type GenreSlug, type Title } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { PosterCard } from "./PosterCard";
import { Icon } from "@/components/ui/Icon";

type Sort = "popular" | "rating" | "newest" | "az";
const SORTS: Array<{ value: Sort; label: string }> = [
  { value: "popular", label: "Popular" },
  { value: "rating", label: "Top rated" },
  { value: "newest", label: "Newest" },
  { value: "az", label: "A – Z" },
];

export function sortTitles(items: Title[], sort: Sort): Title[] {
  const list = [...items];
  if (sort === "rating") list.sort((a, b) => b.score - a.score);
  else if (sort === "newest") list.sort((a, b) => b.year - a.year || b.score - a.score);
  else if (sort === "az") list.sort((a, b) => a.title.localeCompare(b.title));
  return list;
}

interface Props {
  items: Title[];
  /** Show genre chips (default true). */
  genreFilter?: boolean;
}

/** Filterable, sortable poster grid. Items arrive pre-ordered by popularity. */
export function CatalogView({ items, genreFilter = true }: Props) {
  const [genre, setGenre] = useState<GenreSlug | "all">("all");
  const [sort, setSort] = useState<Sort>("popular");

  const available = useMemo(() => GENRES.filter((g) => items.some((t) => t.genres.includes(g.slug))), [items]);
  const shown = useMemo(
    () => sortTitles(genre === "all" ? items : items.filter((t) => t.genres.includes(genre)), sort),
    [items, genre, sort],
  );

  return (
    <section className="wrap" aria-label="Browse titles">
      <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {genreFilter ? (
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0" role="group" aria-label="Filter by genre">
            <button className="chip" aria-pressed={genre === "all"} onClick={() => setGenre("all")}>All</button>
            {available.map((g) => (
              <button key={g.slug} className="chip" aria-pressed={genre === g.slug} onClick={() => setGenre(g.slug)}>
                {g.name}
              </button>
            ))}
          </div>
        ) : <span />}
        <label className="flex shrink-0 items-center gap-3 text-sm font-semibold text-ink-soft">
          Sort
          <span className="glass relative flex h-10 items-center rounded-full pr-9">
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-full cursor-pointer appearance-none rounded-full bg-transparent pl-4 pr-1 text-sm font-semibold text-ink outline-none">
              {SORTS.map((s) => <option key={s.value} value={s.value} className="bg-surface text-ink">{s.label}</option>)}
            </select>
            <Icon name="chevronDown" size={16} className="pointer-events-none absolute right-3 text-ink-mute" />
          </span>
        </label>
      </div>

      <p className="sr-only" role="status">{shown.length} titles</p>
      {shown.length ? (
        <ul className={cn("grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 md:gap-x-5 lg:grid-cols-5 xl:grid-cols-6")}>
          {shown.map((t) => (
            <li key={t.id}><PosterCard item={t} fluid /></li>
          ))}
        </ul>
      ) : (
        <p className="py-16 text-center text-ink-mute">No titles match this filter yet.</p>
      )}
    </section>
  );
}
