"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { genreName, hrefFor, kindLabel, metaLine, search } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { Artwork } from "@/components/ui/Artwork";
import { Icon } from "@/components/ui/Icon";

export function SearchBox({ className, autoFocus = false, onNavigate }: { className?: string; autoFocus?: boolean; onNavigate?: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();

  const results = useMemo(() => search(q).slice(0, 5), [q]);
  const showList = open && q.trim().length > 0;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest("input, textarea, select, [contenteditable]");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);

  function go(href: string) {
    setOpen(false);
    setActive(-1);
    onNavigate?.();
    router.push(href);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => (results.length ? (a + 1) % results.length : -1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (results.length ? (a - 1 + results.length) % results.length : -1));
    } else if (e.key === "Escape") {
      setOpen(false);
      input.current?.blur();
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (showList && active >= 0 && results[active]) go(hrefFor(results[active]));
      else if (q.trim()) go(`/search?q=${encodeURIComponent(q.trim())}`);
    }
  }

  return (
    <div ref={root} className={cn("relative", className)} role="search">
      <div className="glass group flex h-10 items-center gap-2 rounded-full pl-3.5 pr-2 transition focus-within:border-violet focus-within:shadow-[0_0_0_4px_color-mix(in_oklab,var(--violet)_25%,transparent)]">
        <Icon name="search" size={18} className="shrink-0 text-ink-mute transition group-focus-within:text-violet" />
        <input
          ref={input}
          autoFocus={autoFocus}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          spellCheck={false}
          placeholder="Search titles, people, genres"
          aria-label="Search FLIXZA"
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-mute [&::-webkit-search-cancel-button]:hidden"
        />
        <kbd className="hidden rounded-md border border-line px-1.5 py-0.5 text-[0.65rem] font-semibold text-ink-mute xl:block">/</kbd>
      </div>

      {showList && (
        <div className="glass-panel absolute left-0 right-0 top-[calc(100%+0.6rem)] z-50 min-w-[min(22rem,90vw)] overflow-hidden rounded-2xl p-1.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)] md:left-auto md:w-[26rem]">
          {results.length ? (
            <ul id={listId} role="listbox" aria-label="Search suggestions">
              {results.map((r, i) => (
                <li key={r.id} id={`${listId}-${i}`} role="option" aria-selected={i === active}>
                  <Link
                    href={hrefFor(r)}
                    onClick={() => {
                      setOpen(false);
                      onNavigate?.();
                    }}
                    onMouseEnter={() => setActive(i)}
                    className={cn("flex items-center gap-3 rounded-xl p-2 transition", i === active ? "bg-violet/15" : "hover:bg-violet/10")}
                  >
                    <span className="poster block aspect-2/3 w-10 shrink-0 rounded-lg!">
                      <Artwork item={r} showTitle={false} className="size-full" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold">{r.title}</span>
                      <span className="block truncate text-xs text-ink-mute">
                        {kindLabel(r.kind)} · {metaLine(r)} · {genreName(r.genres[0])}
                      </span>
                    </span>
                    <Icon name="chevronRight" size={16} className="text-ink-mute" />
                  </Link>
                </li>
              ))}
              <li role="none" className="mt-1 border-t border-line pt-1">
                <button onClick={() => go(`/search?q=${encodeURIComponent(q.trim())}`)} className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-violet transition hover:bg-violet/10">
                  See all results for &ldquo;{q.trim()}&rdquo;
                  <Icon name="arrowRight" size={16} />
                </button>
              </li>
            </ul>
          ) : (
            <p className="px-3 py-5 text-center text-sm text-ink-mute">
              Nothing found for &ldquo;{q.trim()}&rdquo;. Try a genre, a title or a cast name.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
