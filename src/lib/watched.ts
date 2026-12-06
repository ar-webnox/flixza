"use client";

import { useCallback, useSyncExternalStore } from "react";

const KEY = "flixza:watched:v1";
const EMPTY: string[] = [];
const listeners = new Set<() => void>();
let cache: string[] | null = null;

export const episodeKey = (slug: string, season: number, episode: number): string => `${slug}:${season}:${episode}`;

function read(): string[] {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cache = Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: string[]) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable: kept in memory for this session */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

/** Per-device watched episodes. Empty on the server and during hydration. */
export function useWatched(slug: string) {
  const all = useSyncExternalStore(subscribe, read, () => EMPTY);
  const has = useCallback((season: number, episode: number) => all.includes(episodeKey(slug, season, episode)), [all, slug]);
  const toggle = useCallback(
    (season: number, episode: number) => {
      const k = episodeKey(slug, season, episode);
      const cur = read();
      write(cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k]);
    },
    [slug],
  );
  /** Mark many episodes at once (true) or clear them (false). */
  const setMany = useCallback(
    (keys: string[], on: boolean) => {
      const cur = read();
      write(on ? [...new Set([...cur, ...keys])] : cur.filter((k) => !keys.includes(k)));
    },
    [],
  );
  return { has, toggle, setMany };
}
