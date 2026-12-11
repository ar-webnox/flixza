"use client";

import { useCallback } from "react";
import { createPersisted, validateStrings } from "./storage";

export const watchedStore = createPersisted<string[]>("flixza:watched:v1", [], validateStrings);

export const episodeKey = (slug: string, season: number, episode: number): string => `${slug}:${season}:${episode}`;

/** Per-device watched episodes. Empty on the server and during hydration. */
export function useWatched(slug: string) {
  const all = watchedStore.use();
  const has = useCallback((season: number, episode: number) => all.includes(episodeKey(slug, season, episode)), [all, slug]);
  const toggle = useCallback(
    (season: number, episode: number) => {
      const k = episodeKey(slug, season, episode);
      watchedStore.set((cur) => (cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k]));
    },
    [slug],
  );
  /** Mark many episodes at once (true) or clear them (false). */
  const setMany = useCallback((keys: string[], on: boolean) => {
    watchedStore.set((cur) => (on ? [...new Set([...cur, ...keys])] : cur.filter((k) => !keys.includes(k))));
  }, []);
  return { has, toggle, setMany };
}

/** Total watched episodes across all titles (for the settings page). */
export function useWatchedCount(): number {
  return watchedStore.use().length;
}
