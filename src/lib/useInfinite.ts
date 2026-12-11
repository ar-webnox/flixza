"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Progressive reveal for long lists: shows `pageSize` items, then more as the sentinel nears the viewport
 * (or on demand through `loadMore`). Resets whenever `sig` changes (e.g. the filters changed).
 */
export function useInfinite<T>(items: readonly T[], sig: string, pageSize: number) {
  const [pg, setPg] = useState({ sig, n: pageSize });
  const visible = pg.sig === sig ? pg.n : pageSize;
  const shown = items.slice(0, visible);
  const more = items.length > visible;
  const loadMore = useCallback(() => setPg({ sig, n: visible + pageSize }), [sig, visible, pageSize]);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sentinel.current;
    if (!el || !more) return;
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && loadMore(), { rootMargin: "700px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [more, loadMore]);

  return { shown, more, loadMore, sentinel };
}
