"use client";

import Link from "next/link";
import { titlesById } from "@/lib/catalog";
import { useHydrated, useMyList } from "@/lib/myList";
import { Icon } from "@/components/ui/Icon";
import { PosterCard } from "./PosterCard";

function EmptyState() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center py-12 text-center md:py-20">
      <div className="relative mb-8 h-40 w-56" aria-hidden="true">
        {[-12, 0, 12].map((r, i) => (
          <div
            key={r}
            className="absolute left-1/2 top-0 h-36 w-24 -translate-x-1/2 rounded-2xl border border-dashed border-line-strong bg-surface/60"
            style={{ transform: `translateX(calc(-50% + ${r * 4}px)) rotate(${r}deg)`, zIndex: i === 1 ? 2 : 1, animation: `float ${5 + i}s ease-in-out ${i * 0.4}s infinite` }}
          />
        ))}
        <div className="absolute left-1/2 top-12 z-3 grid size-14 -translate-x-1/2 place-items-center rounded-full bg-linear-to-br from-violet to-magenta text-white shadow-[0_10px_30px_-6px_var(--violet)]">
          <Icon name="plus" size={26} strokeWidth={2.2} />
        </div>
      </div>
      <h2 className="text-2xl font-extrabold md:text-3xl">Your list is waiting</h2>
      <p className="mt-3 text-ink-soft">
        Tap the <span className="inline-grid size-6 translate-y-1 place-items-center rounded-full bg-violet text-white"><Icon name="plus" size={13} strokeWidth={2.4} /></span> on any
        title to save it here. Your list stays on this device.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">Discover titles</Link>
        <Link href="/genres" className="btn btn-glass">Browse genres</Link>
      </div>
    </div>
  );
}

export function MyListView() {
  const { ids, clear } = useMyList();
  const hydrated = useHydrated();
  const items = titlesById(ids);

  if (!hydrated) {
    return (
      <div className="wrap" aria-busy="true">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {Array.from({ length: 6 }, (_, i) => (
            <li key={i} className="aspect-2/3 animate-pulse rounded-2xl bg-surface-2" />
          ))}
        </ul>
      </div>
    );
  }

  if (!items.length) return <div className="wrap"><EmptyState /></div>;

  return (
    <section className="wrap" aria-label="Saved titles">
      <div className="mb-7 flex items-center justify-between">
        <p className="text-sm font-semibold text-ink-soft" role="status">{items.length} saved {items.length === 1 ? "title" : "titles"}</p>
        <button onClick={clear} className="chip"><Icon name="trash" size={15} />Clear list</button>
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 md:gap-x-5 lg:grid-cols-5 xl:grid-cols-6">
        {items.map((t) => <li key={t.id}><PosterCard item={t} fluid /></li>)}
      </ul>
    </section>
  );
}
