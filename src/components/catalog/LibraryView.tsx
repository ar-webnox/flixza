"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { titlesById, type Kind, type Title } from "@/lib/catalog";
import { useFavorites } from "@/lib/favorites";
import { useHydrated, useMyList } from "@/lib/myList";
import { usePrefs } from "@/lib/prefs";
import { useStorageBlocked } from "@/lib/storage";
import { useRecent } from "@/lib/viewHistory";
import { ConfirmButton } from "@/components/ui/ConfirmButton";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PosterGridSkeleton } from "@/components/ui/Skeleton";
import { Select } from "@/components/ui/Select";
import { PosterCard } from "./PosterCard";

type Tab = "list" | "favorites" | "recent";
type LibSort = "added" | "az" | "top";

const TABS: Array<{ id: Tab; label: string; icon: IconName }> = [
  { id: "list", label: "My List", icon: "bookmark" },
  { id: "favorites", label: "Favorites", icon: "heart" },
  { id: "recent", label: "Recently viewed", icon: "history" },
];
const KINDS: Array<{ value: Kind | "all"; label: string }> = [
  { value: "all", label: "All" },
  { value: "movie", label: "Movies" },
  { value: "series", label: "TV Shows" },
  { value: "anime", label: "Anime" },
];
const SORTS: Array<{ value: LibSort; label: string; hint: string }> = [
  { value: "added", label: "Recently added", hint: "Newest saves first" },
  { value: "az", label: "Title A to Z", hint: "Alphabetical" },
  { value: "top", label: "Highest rated", hint: "Best scores first" },
];

function ListArt() {
  return (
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
  );
}

function sortItems(items: Title[], sort: LibSort): Title[] {
  if (sort === "az") return [...items].sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "top") return [...items].sort((a, b) => b.score - a.score);
  return items;
}

export function LibraryView() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const raw = sp.get("tab");
  const tab: Tab = raw === "favorites" || raw === "recent" ? raw : "list";

  const hydrated = useHydrated();
  const blocked = useStorageBlocked();
  const { prefs } = usePrefs();
  const list = useMyList();
  const favs = useFavorites();
  const recent = useRecent();
  const [kind, setKind] = useState<Kind | "all">("all");
  const [sort, setSort] = useState<LibSort>("added");
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  const stores = { list, favorites: favs, recent } as const;
  const counts: Record<Tab, number> = { list: list.ids.length, favorites: favs.ids.length, recent: recent.ids.length };
  const items = titlesById(stores[tab].ids);
  const visible = sortItems(kind === "all" ? items : items.filter((t) => t.kind === kind), tab === "recent" ? "added" : sort);

  const setTab = (t: Tab) => router.replace(t === "list" ? pathname : `${pathname}?tab=${t}`, { scroll: false });

  function onTabKey(e: React.KeyboardEvent, i: number) {
    const to = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? TABS.length - 1 : null;
    if (to === null) return;
    e.preventDefault();
    const n = (to + TABS.length) % TABS.length;
    setTab(TABS[n].id);
    tabs.current?.[n]?.focus();
  }

  const label = TABS.find((t) => t.id === tab)?.label ?? "";

  return (
    <section className="wrap" aria-label="Your library">
      <div role="tablist" aria-label="Library sections" className="no-scrollbar -mx-5 mb-6 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              if (tabs.current) tabs.current[i] = el;
            }}
            role="tab"
            id={`lib-tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls="lib-panel"
            tabIndex={tab === t.id ? 0 : -1}
            onClick={() => setTab(t.id)}
            onKeyDown={(e) => onTabKey(e, i)}
            className="chip h-11 px-5"
            data-active={tab === t.id}
          >
            <Icon name={t.icon} size={16} />
            {t.label}
            {hydrated && <span className="text-xs font-medium opacity-70">{counts[t.id]}</span>}
          </button>
        ))}
      </div>

      {blocked && (
        <div role="alert" className="mb-6 flex items-start gap-3 rounded-2xl border border-magenta/40 bg-magenta/10 p-4 text-sm">
          <Icon name="alert" size={18} className="mt-0.5 shrink-0 text-magenta" />
          <p>
            <span className="font-bold">Your browser is blocking storage.</span>{" "}
            <span className="text-ink-soft">Your list and favorites only last until you close this tab. Leaving private mode or allowing site data makes them stick.</span>
          </p>
        </div>
      )}

      <div role="tabpanel" id="lib-panel" aria-labelledby={`lib-tab-${tab}`}>
        {!hydrated ? (
          <PosterGridSkeleton count={6} />
        ) : items.length === 0 ? (
          tab === "list" ? (
            <EmptyState
              as="h2"
              art={<ListArt />}
              title="Your list is waiting"
              actions={
                <>
                  <Link href="/" className="btn btn-primary">Discover titles</Link>
                  <Link href="/genres" className="btn btn-glass">Browse genres</Link>
                </>
              }
              className="py-12 md:py-20 max-w-xl"
            >
              Tap the <span className="inline-grid size-6 translate-y-1 place-items-center rounded-full bg-violet text-white"><Icon name="plus" size={13} strokeWidth={2.4} /></span> on any title to save it here. Your list stays on this device.
            </EmptyState>
          ) : tab === "favorites" ? (
            <EmptyState
              as="h2"
              icon="heart"
              title="No favorites yet"
              actions={
                <>
                  <Link href="/explore?sort=top" className="btn btn-primary">See top rated</Link>
                  <Link href="/explore" className="btn btn-glass">Explore everything</Link>
                </>
              }
            >
              Tap the heart on any title to keep your best-loved picks together.
            </EmptyState>
          ) : (
            <EmptyState
              as="h2"
              icon="history"
              title="Nothing viewed yet"
              actions={
                <>
                  <Link href="/" className="btn btn-primary">Start browsing</Link>
                  {!prefs.saveHistory && <Link href="/settings" className="btn btn-glass">Open preferences</Link>}
                </>
              }
            >
              {prefs.saveHistory ? "Titles you open show up here so you can jump back in." : "Viewing history is turned off. You can switch it back on in preferences."}
            </EmptyState>
          )
        ) : (
          <>
            <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0" role="group" aria-label="Filter by type">
                {KINDS.map((k) => (
                  <button key={k.value} type="button" className="chip" aria-pressed={kind === k.value} onClick={() => setKind(k.value)}>
                    {k.label}
                    <span className="text-xs font-medium opacity-70">{k.value === "all" ? items.length : items.filter((t) => t.kind === k.value).length}</span>
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                {tab !== "recent" && <Select label="Sort" value={sort} options={SORTS} onChange={setSort} align="right" panelClassName="w-56" />}
                <ConfirmButton label={`Clear ${label.toLowerCase()}`} confirmLabel="Tap again to clear" onConfirm={stores[tab].clear} />
              </div>
            </div>

            <p className="mb-5 text-sm font-semibold text-ink-soft" role="status" aria-live="polite">
              {visible.length} {visible.length === 1 ? "title" : "titles"}
              {tab === "recent" && <span className="text-ink-mute"> · most recent first</span>}
            </p>

            {visible.length ? (
              <ul className="poster-grid">
                {visible.map((t) => (
                  <li key={t.id}>
                    <PosterCard
                      item={t}
                      fluid
                      extraAction={
                        tab === "recent" ? (
                          <button
                            type="button"
                            aria-label={`Remove ${t.title} from recently viewed`}
                            title="Remove from history"
                            onClick={() => recent.remove(t.id)}
                            className="relative z-10 grid size-9 place-items-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition duration-300 hover:border-white/60 hover:bg-black/65 active:scale-90"
                          >
                            <Icon name="x" size={16} />
                          </button>
                        ) : undefined
                      }
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState as="h2" icon="filter" title={`No ${KINDS.find((k) => k.value === kind)?.label.toLowerCase()} here yet`} actions={<button type="button" className="btn btn-primary" onClick={() => setKind("all")}>Show everything</button>}>
                Nothing of that type in {label}.
              </EmptyState>
            )}
          </>
        )}
      </div>

      {hydrated && tab === "recent" && !prefs.saveHistory && items.length > 0 && (
        <p className="mt-8 text-sm text-ink-mute">
          Viewing history is currently off, so new titles are not added. <Link href="/settings" className="font-semibold text-violet hover:underline">Change this in preferences.</Link>
        </p>
      )}
    </section>
  );
}
