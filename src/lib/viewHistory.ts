"use client";

import { useCallback } from "react";
import { prefsStore } from "./prefs";
import { createPersisted, validateStrings } from "./storage";

const MAX = 24;
export const recentStore = createPersisted<string[]>("flixza:recent:v1", [], validateStrings);

/** Record a title view (newest first, deduplicated, capped). Honors the "remember history" preference. */
export function recordView(id: string) {
  if (!prefsStore.get().saveHistory) return;
  if (recentStore.get()[0] === id) return;
  recentStore.set((cur) => [id, ...cur.filter((x) => x !== id)].slice(0, MAX));
}

export function useRecent() {
  const ids = recentStore.use();
  const remove = useCallback((id: string) => recentStore.set((cur) => cur.filter((x) => x !== id)), []);
  const clear = useCallback(() => recentStore.set([]), []);
  return { ids, remove, clear };
}
