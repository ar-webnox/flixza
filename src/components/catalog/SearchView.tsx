"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { CATALOG, GENRES, byPopular, search, type GenreSlug, type Kind } from "@/lib/catalog";
import { Icon } from "@/components/ui/Icon";
import { Select } from "@/components/ui/Select";
import { GenreTiles } from "./GenreTiles";
import { PosterCard } from "./PosterCard";

const TYPES: Array<{ value: Kind | "all"; label: string }> = [
  { value: "all", label: "All" },
  { value: "movie", label: "Movies" },
  { value: "series", label: "TV Shows" },
  { value: "anime", label: "Anime" },
];
const SUGGESTIONS = ["Neon", "Space", "Detective", "Dragon", "Sea", "Radio", "Samurai"];

export function SearchView() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const initial = params.get("q") ?? "";
  const [q, setQ] = useState(initial);
  const [type, setType] = useState<Kind | "all">("all");
  const [genre, setGenre] = useState<GenreSlug | "all">("all");

  function update(next: string) {
    setQ(next);
    const sp = new URLSearchParams();
    if (next.trim()) sp.set("q", next);
    router.replace(sp.size ? `${pathname}?${sp}` : pathname, { scroll: false });
  }

  const trimmed = q.trim();
  const results = useMemo(() => {
    let list = trimmed ? search(trimmed) : [];
    if (type !== "all") list = list.filter((t) => t.kind === type);
    if (genre !== "all") list = list.filter((t) => t.genres.includes(genre));
    return list;
  }, [trimmed, type, genre]);

  return (
    <div className="wrap">
      <form role="search" onSubmit={(e) => e.preventDefault()} className="mx-auto max-w-3xl">
        <label htmlFor="page-search" className="sr-only">Search titles, people and genres</label>
        <div className="glass group flex h-14 items-center gap-3 rounded-full px-5 transition focus-within:border-violet focus-within:shadow-[0_0_0_5px_color-mix(in_oklab,var(--violet)_22%,transparent)] md:h-16">
          <Icon name="search" size={22} className="text-ink-mute transition group-focus-within:text-violet" />
          <input
            id="page-search"
            autoFocus
            value={q}
            onChange={(e) => update(e.target.value)}
            type="search"
            autoComplete="off"
            enterKeyHint="search"
            placeholder="Search titles, people, genres…"
            className="min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-ink-mute md:text-lg [&::-webkit-search-cancel-button]:hidden"
          />
          {q && (
            <button type="button" aria-label="Clear search" onClick={() => update("")} className="grid size-8 place-items-center rounded-full bg-surface-2 text-ink-soft transition hover:text-ink">
              <Icon name="x" size={16} />
            </button>
          )}
        </div>
      </form>

      {trimmed ? (
        <div className="mt-8">
          <div className="flex flex-wrap gap-2 md:justify-center" role="group" aria-label="Filters">
            {TYPES.map((t) => (
              <button key={t.value} className="chip" aria-pressed={type === t.value} onClick={() => setType(t.value)}>{t.label}</button>
            ))}
            <span aria-hidden="true" className="mx-1 hidden w-px bg-line md:block" />
            <Select
              label="Genre"
              value={genre}
              options={[{ value: "all", label: "Any genre" }, ...GENRES.map((g) => ({ value: g.slug as string, label: g.name }))]}
              active={genre !== "all"}
              onChange={(v) => setGenre(v as GenreSlug | "all")}
              panelClassName="max-h-80 w-56 overflow-y-auto"
            />
          </div>

          <p className="mb-6 mt-8 text-sm font-semibold text-ink-soft" role="status">
            {results.length} {results.length === 1 ? "result" : "results"} for &ldquo;{trimmed}&rdquo;
          </p>
          {results.length ? (
            <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 md:gap-x-5 lg:grid-cols-5 xl:grid-cols-6">
              {results.map((t) => <li key={t.id}><PosterCard item={t} fluid /></li>)}
            </ul>
          ) : (
            <div className="mx-auto max-w-md py-12 text-center">
              <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-surface-2 text-ink-mute"><Icon name="search" size={26} /></div>
              <h2 className="text-xl font-extrabold">No matches</h2>
              <p className="mt-2 text-ink-soft">Check the spelling, loosen the filters or try one of these.</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {SUGGESTIONS.slice(0, 4).map((s) => <button key={s} className="chip" onClick={() => { setType("all"); setGenre("all"); update(s); }}>{s}</button>)}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-12 grid gap-14">
          <div className="text-center">
            <p className="eyebrow mb-4 justify-center">Try searching for</p>
            <div className="flex flex-wrap justify-center gap-2.5">
              {SUGGESTIONS.map((s) => <button key={s} className="chip" onClick={() => update(s)}><Icon name="search" size={14} />{s}</button>)}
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
