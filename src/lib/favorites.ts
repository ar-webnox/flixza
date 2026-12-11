"use client";

import { useCallback } from "react";
import { createPersisted, validateStrings } from "./storage";

export const favoritesStore = createPersisted<string[]>("flixza:favorites:v1", [], validateStrings);

/** Favorite title ids, newest first. */
export function useFavorites() {
  const ids = favoritesStore.use();
  const toggle = useCallback((id: string) => {
    favoritesStore.set((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [id, ...cur]));
  }, []);
  const clear = useCallback(() => favoritesStore.set([]), []);
  return { ids, has: (id: string) => ids.includes(id), toggle, clear };
}
