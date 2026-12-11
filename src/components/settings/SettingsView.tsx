"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useFavorites } from "@/lib/favorites";
import { useHydrated, useMyList } from "@/lib/myList";
import { DEFAULT_SORTS, usePrefs, type Density } from "@/lib/prefs";
import { SORT_OPTIONS } from "@/lib/discovery";
import { useSearchHistory } from "@/lib/searchHistory";
import { useStorageBlocked } from "@/lib/storage";
import { showToast } from "@/lib/toast";
import { useRecent } from "@/lib/viewHistory";
import { useWatchedCount, watchedStore } from "@/lib/watched";
import { cn } from "@/lib/utils";
import { ConfirmButton } from "@/components/ui/ConfirmButton";
import { Icon } from "@/components/ui/Icon";
import { Select } from "@/components/ui/Select";
import { Skeleton } from "@/components/ui/Skeleton";
import { Switch } from "@/components/ui/Switch";
import { ThemeSegmented } from "@/components/ui/ThemeSwitcher";

/**
 * Each glass card is its own stacking context, so a dropdown opened inside one would paint beneath the
 * next card. Earlier sections therefore get a higher `layer`, letting menus overlap the cards below.
 */
function Section({ title, hint, layer, children }: { title: string; hint: string; layer: number; children: ReactNode }) {
  return (
    <section className="glass relative rounded-3xl p-5 md:p-7" style={{ zIndex: layer }} aria-labelledby={`s-${title}`}>
      <h2 id={`s-${title}`} className="text-xl font-extrabold">{title}</h2>
      <p className="mt-1 text-sm text-ink-mute">{hint}</p>
      <div className="mt-3 divide-y divide-line">{children}</div>
    </section>
  );
}

function Row({ id, label, hint, children }: { id: string; label: string; hint: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
      <div className="min-w-0">
        <p id={id} className="font-bold">{label}</p>
        <p id={`${id}-d`} className="text-sm text-ink-mute">{hint}</p>
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

const DENSITIES: Array<{ value: Density; label: string }> = [
  { value: "comfortable", label: "Comfortable" },
  { value: "compact", label: "Compact" },
];

export function SettingsView() {
  const hydrated = useHydrated();
  const blocked = useStorageBlocked();
  const { prefs, set, reset } = usePrefs();
  const list = useMyList();
  const favs = useFavorites();
  const recent = useRecent();
  const searches = useSearchHistory();
  const watched = useWatchedCount();

  if (!hydrated) {
    return (
      <div className="wrap grid gap-5" role="status" aria-label="Loading preferences">
        {[0, 1, 2].map((i) => <Skeleton key={i} className="h-56 rounded-3xl" />)}
      </div>
    );
  }

  const sortOptions = SORT_OPTIONS.filter((o) => DEFAULT_SORTS.includes(o.value));

  const clearAll = () => {
    list.clear();
    favs.clear();
    recent.clear();
    searches.clear();
    watchedStore.set([]);
    showToast("Cleared all saved data on this device");
  };

  return (
    <div className="wrap grid max-w-4xl gap-5">
      {blocked && (
        <div role="alert" className="flex items-start gap-3 rounded-2xl border border-accent/40 bg-accent/10 p-4 text-sm">
          <Icon name="alert" size={18} className="mt-0.5 shrink-0 text-accent" />
          <p>
            <span className="font-bold">Your browser is blocking storage.</span>{" "}
            <span className="text-ink-soft">Changes here apply until you close this tab, then reset. Allowing site data makes them stick.</span>
          </p>
        </div>
      )}

      <Section title="Appearance" hint="How FLIXZA looks on this device." layer={4}>
        <Row id="pref-theme" label="Theme" hint="Light, dark or follow your device.">
          <ThemeSegmented />
        </Row>
        <Row id="pref-density" label="Poster grid" hint="Compact fits more titles on screen.">
          <div role="radiogroup" aria-labelledby="pref-density" className="glass inline-flex rounded-full p-1">
            {DENSITIES.map((d) => (
              <button
                key={d.value}
                type="button"
                role="radio"
                aria-checked={prefs.density === d.value}
                onClick={() => set({ density: d.value })}
                className={cn("h-9 rounded-full px-4 text-sm font-semibold transition", prefs.density === d.value ? "bg-linear-to-r from-accent-deep to-accent text-on-accent shadow-[0_6px_16px_-6px_var(--accent)]" : "text-ink-soft hover:text-ink")}
              >
                {d.label}
              </button>
            ))}
          </div>
        </Row>
        <Row id="pref-previews" label="Hover previews" hint="Show a synopsis when you hover a poster.">
          <Switch checked={prefs.hoverPreviews} onChange={(v) => set({ hoverPreviews: v })} labelledBy="pref-previews" describedBy="pref-previews-d" />
        </Row>
      </Section>

      <Section title="Browsing" hint="Defaults for Movies, TV Shows, Anime, Explore and genres." layer={3}>
        <Row id="pref-sort" label="Default sort" hint="Used whenever a page does not choose its own.">
          <Select label="Sort" value={prefs.defaultSort} options={sortOptions} onChange={(defaultSort) => set({ defaultSort })} align="right" panelClassName="w-64" />
        </Row>
        <Row id="pref-hero" label="Auto-play the home carousel" hint="Rotate featured titles every few seconds.">
          <Switch checked={prefs.heroAutoplay} onChange={(v) => set({ heroAutoplay: v })} labelledBy="pref-hero" describedBy="pref-hero-d" />
        </Row>
      </Section>

      <Section title="Privacy and data" hint="Everything is stored in this browser only. There is no account and nothing is sent anywhere." layer={2}>
        <Row id="pref-history" label="Remember recently viewed" hint="Keep the titles you open in your library.">
          <Switch checked={prefs.saveHistory} onChange={(v) => set({ saveHistory: v })} labelledBy="pref-history" describedBy="pref-history-d" />
        </Row>
        <Row id="pref-searches" label="Remember recent searches" hint="Offer your last searches as suggestions.">
          <Switch checked={prefs.saveSearches} onChange={(v) => set({ saveSearches: v })} labelledBy="pref-searches" describedBy="pref-searches-d" />
        </Row>
        {(
          [
            { id: "d-list", label: "My List", n: list.ids.length, clear: list.clear, to: "/my-list" },
            { id: "d-favs", label: "Favorites", n: favs.ids.length, clear: favs.clear, to: "/my-list?tab=favorites" },
            { id: "d-recent", label: "Recently viewed", n: recent.ids.length, clear: recent.clear, to: "/my-list?tab=recent" },
            { id: "d-search", label: "Recent searches", n: searches.items.length, clear: searches.clear },
            { id: "d-watched", label: "Watched episodes", n: watched, clear: () => watchedStore.set([]) },
          ] as Array<{ id: string; label: string; n: number; clear: () => void; to?: string }>
        ).map((r) => (
          <Row key={r.id} id={r.id} label={r.label} hint={`${r.n} saved`}>
            <div className="flex items-center gap-2">
              {r.to && r.n > 0 && <Link href={r.to} className="chip h-10">View</Link>}
              <ConfirmButton label="Clear" confirmLabel="Tap to confirm" onConfirm={r.clear} disabled={r.n === 0} />
            </div>
          </Row>
        ))}
      </Section>

      <Section title="Reset" hint="Start fresh whenever you like." layer={1}>
        <Row id="pref-reset" label="Reset preferences" hint="Restore every setting above to its default. Your saved titles stay.">
          <ConfirmButton label="Reset preferences" icon="replay" confirmLabel="Tap to confirm" onConfirm={() => { reset(); showToast("Preferences restored to defaults"); }} />
        </Row>
        <Row id="pref-wipe" label="Clear all my data" hint="Remove your list, favorites, history, searches and watched episodes.">
          <ConfirmButton label="Clear everything" confirmLabel="Tap to confirm" onConfirm={clearAll} />
        </Row>
      </Section>
    </div>
  );
}
