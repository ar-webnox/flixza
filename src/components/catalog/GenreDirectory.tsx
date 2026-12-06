"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CATALOG, GENRES } from "@/lib/catalog";
import { TYPE_OPTIONS, genreStats, type TypeFilter } from "@/lib/discovery";
import { cn } from "@/lib/utils";
import { Artwork } from "@/components/ui/Artwork";
import { Icon } from "@/components/ui/Icon";
import { Select } from "@/components/ui/Select";

type GenreSort = "count" | "az";
const SORTS = [
  { value: "count" as const, label: "Most titles" },
  { value: "az" as const, label: "A to Z" },
];

export function GenreDirectory() {
  const [type, setType] = useState<TypeFilter>("all");
  const [sort, setSort] = useState<GenreSort>("count");
  const [q, setQ] = useState("");

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return GENRES.map((g) => ({ g, s: genreStats(g.slug, type) }))
      .filter((r) => r.s.total > 0 && (!needle || r.g.name.toLowerCase().includes(needle) || r.g.blurb.toLowerCase().includes(needle)))
      .sort((a, b) => (sort === "az" ? a.g.name.localeCompare(b.g.name) : b.s.total - a.s.total || a.g.name.localeCompare(b.g.name)));
  }, [type, sort, q]);

  const poolSize = CATALOG.filter((t) => type === "all" || t.kind === type).length;
  const typeNoun = type === "all" ? "titles" : TYPE_OPTIONS.find((t) => t.value === type)?.label.toLowerCase();

  return (
    <section className="wrap" aria-label="Genre directory">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0" role="group" aria-label="Content type">
          {TYPE_OPTIONS.map((t) => (
            <button key={t.value} type="button" className="chip h-10" aria-pressed={type === t.value} onClick={() => setType(t.value)}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <label className="glass group flex h-10 min-w-0 flex-1 items-center gap-2 rounded-full pl-3.5 pr-3 transition focus-within:border-violet lg:w-64 lg:flex-none">
            <Icon name="search" size={16} className="shrink-0 text-ink-mute" />
            <span className="sr-only">Filter genres</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              type="search"
              placeholder="Find a genre"
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-ink-mute [&::-webkit-search-cancel-button]:hidden"
            />
          </label>
          <Select label="Sort" value={sort} options={SORTS} onChange={setSort} align="right" panelClassName="w-48" />
        </div>
      </div>

      <p className="mb-5 text-sm font-semibold text-ink-soft" role="status" aria-live="polite">
        {rows.length} {rows.length === 1 ? "genre" : "genres"} · {poolSize} {typeNoun}
      </p>

      {rows.length ? (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
          {rows.map(({ g, s }) => {
            const breakdown = [
              s.movie > 0 && `${s.movie} ${s.movie === 1 ? "movie" : "movies"}`,
              s.series > 0 && `${s.series} series`,
              s.anime > 0 && `${s.anime} anime`,
            ].filter(Boolean) as string[];
            return (
              <li key={g.slug}>
                <Link
                  href={type === "all" ? `/genres/${g.slug}` : `/genres/${g.slug}?type=${type}`}
                  className="group relative flex h-52 flex-col justify-between overflow-hidden rounded-3xl p-5 text-white shadow-[var(--shadow-card)] ring-1 ring-white/10 transition duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-glow)] md:h-56"
                  style={{ background: `linear-gradient(130deg, ${g.colors[0]}, ${g.colors[1]})` }}
                >
                  <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-black/10" />
                  <div className="pointer-events-none absolute right-1 top-5 flex" aria-hidden="true">
                    {s.top.map((t, i) => (
                      <div
                        key={t.id}
                        className="-ml-6 w-14 overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/25 transition duration-500 group-hover:-translate-y-1.5 sm:w-16 lg:w-[4.75rem]"
                        style={{ aspectRatio: "2 / 3", transform: `rotate(${(i - 1) * 8}deg) translateY(${Math.abs(i - 1) * 8}px)`, zIndex: 3 - Math.abs(i - 1) }}
                      >
                        <Artwork item={t} showTitle={false} className="size-full" />
                      </div>
                    ))}
                  </div>
                  <div className="relative">
                    <h2 className="font-display text-2xl font-extrabold leading-none md:text-3xl">{g.name}</h2>
                    <p className="mt-2 max-w-34 text-xs leading-snug text-white/80 lg:max-w-42">{g.blurb}</p>
                  </div>
                  <div className="relative flex items-end justify-between gap-3">
                    <p className="flex flex-wrap gap-1.5 text-[0.7rem] font-bold">
                      {breakdown.map((b) => (
                        <span key={b} className="rounded-full bg-black/35 px-2.5 py-1 backdrop-blur">{b}</span>
                      ))}
                    </p>
                    <span className={cn("grid size-9 shrink-0 place-items-center rounded-full bg-white/20 backdrop-blur transition group-hover:bg-white group-hover:text-black")}>
                      <Icon name="arrowRight" size={16} />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mx-auto max-w-md py-16 text-center">
          <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-surface-2 text-ink-mute"><Icon name="search" size={26} /></div>
          <h2 className="text-xl font-extrabold">No genre matches</h2>
          <p className="mt-2 text-ink-soft">Try a shorter name or switch the content type.</p>
          <button type="button" className="btn btn-primary mt-6" onClick={() => { setQ(""); setType("all"); }}>Reset</button>
        </div>
      )}
    </section>
  );
}
