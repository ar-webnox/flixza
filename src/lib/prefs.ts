"use client";

import { useCallback } from "react";
import type { SortKey } from "./discovery";
import { createPersisted } from "./storage";
import { PREFS_KEY } from "./themeScript";

export type Density = "comfortable" | "compact";

export interface Prefs {
  /** Auto-advance the home hero carousel. */
  heroAutoplay: boolean;
  /** Show the synopsis preview when hovering a poster. */
  hoverPreviews: boolean;
  /** Remember recently viewed titles on this device. */
  saveHistory: boolean;
  /** Remember recent searches on this device. */
  saveSearches: boolean;
  /** Sort used by browse pages when the URL does not specify one. */
  defaultSort: SortKey;
  /** Poster grid density. */
  density: Density;
}

export const DEFAULT_PREFS: Prefs = {
  heroAutoplay: true,
  hoverPreviews: true,
  saveHistory: true,
  saveSearches: true,
  defaultSort: "popular",
  density: "comfortable",
};

/** Sorts that make sense as a standing default. */
export const DEFAULT_SORTS: SortKey[] = ["popular", "trending", "top", "newest", "added", "az", "za"];


/** Merge stored JSON over the defaults field by field, so a bad or partial value never breaks the app. */
export function validatePrefs(raw: unknown): Prefs {
  const r = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const bool = (k: keyof Prefs, d: boolean) => (typeof r[k] === "boolean" ? (r[k] as boolean) : d);
  return {
    heroAutoplay: bool("heroAutoplay", DEFAULT_PREFS.heroAutoplay),
    hoverPreviews: bool("hoverPreviews", DEFAULT_PREFS.hoverPreviews),
    saveHistory: bool("saveHistory", DEFAULT_PREFS.saveHistory),
    saveSearches: bool("saveSearches", DEFAULT_PREFS.saveSearches),
    defaultSort: DEFAULT_SORTS.includes(r.defaultSort as SortKey) ? (r.defaultSort as SortKey) : DEFAULT_PREFS.defaultSort,
    density: r.density === "compact" ? "compact" : "comfortable",
  };
}

export const prefsStore = createPersisted<Prefs>(PREFS_KEY, DEFAULT_PREFS, validatePrefs);

export function usePrefs() {
  const prefs = prefsStore.use();
  const set = useCallback((patch: Partial<Prefs>) => prefsStore.set((cur) => ({ ...cur, ...patch })), []);
  const reset = useCallback(() => prefsStore.set(DEFAULT_PREFS), []);
  return { prefs, set, reset };
}
