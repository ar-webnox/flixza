"use client";

import { useCallback, useSyncExternalStore } from "react";
import { createPersisted, validateStrings } from "./storage";

/** The watchlist. Key kept from earlier steps so existing saved lists survive. */
export const watchlistStore = createPersisted<string[]>("flixza:my-list:v1", [], validateStrings);

/** Saved title ids, newest first. Empty on the server and during hydration. */
export function useMyList() {
  const ids = watchlistStore.use();
  const toggle = useCallback((id: string) => {
    watchlistStore.set((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [id, ...cur]));
  }, []);
  const clear = useCallback(() => watchlistStore.set([]), []);
  return { ids, has: (id: string) => ids.includes(id), toggle, clear };
}

const noopSubscribe = () => () => {};
/** True once running in the browser after hydration. */
export function useHydrated(): boolean {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}
