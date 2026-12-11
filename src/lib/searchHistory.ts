"use client";

import { useCallback } from "react";
import { prefsStore } from "./prefs";
import { createPersisted, validateStrings } from "./storage";

const MAX = 8;
export const searchesStore = createPersisted<string[]>("flixza:searches:v1", [], validateStrings);

const clean = (q: string) => q.trim().replace(/\s+/g, " ");

/** Remember a submitted search (case-insensitive dedupe, newest first). Honors the "remember searches" preference. */
export function recordSearch(q: string) {
  const text = clean(q);
  if (text.length < 2 || !prefsStore.get().saveSearches) return;
  searchesStore.set((cur) => [text, ...cur.filter((x) => x.toLowerCase() !== text.toLowerCase())].slice(0, MAX));
}

export function useSearchHistory() {
  const items = searchesStore.use();
  const remove = useCallback((q: string) => searchesStore.set((cur) => cur.filter((x) => x !== q)), []);
  const clear = useCallback(() => searchesStore.set([]), []);
  return { items, remove, clear };
}
