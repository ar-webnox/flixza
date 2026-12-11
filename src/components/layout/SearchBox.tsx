"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { hrefFor, kindLabel, metaLine, type Genre } from "@/lib/catalog";
import { suggest, trendingSearches, type PersonHit, type SearchResult } from "@/lib/search";
import { recordSearch, useSearchHistory } from "@/lib/searchHistory";
import { cn } from "@/lib/utils";
import { Artwork } from "@/components/ui/Artwork";
import { Highlight } from "@/components/ui/Highlight";
import { Icon } from "@/components/ui/Icon";

type Opt =
  | { kind: "title"; r: SearchResult; href: string }
  | { kind: "person"; hit: PersonHit; href: string }
  | { kind: "genre"; g: Genre; href: string }
  | { kind: "recent"; text: string }
  | { kind: "trend"; text: string }
  | { kind: "fix"; text: string }
  | { kind: "all"; text: string };

const HEADINGS: Partial<Record<Opt["kind"], string>> = { recent: "Recent searches", trend: "Trending", title: "Titles", person: "People", genre: "Genres" };
const initials = (name: string) => name.split(" ").map((p) => p[0]).slice(0, 2).join("");
const searchHref = (q: string) => `/search?q=${encodeURIComponent(q)}`;

export function SearchBox({ className, autoFocus = false, onNavigate }: { className?: string; autoFocus?: boolean; onNavigate?: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();
  const history = useSearchHistory();

  const trimmed = q.trim();
  const sug = useMemo(() => suggest(q), [q]);
  const trend = useMemo(() => trendingSearches(4), []);

  const opts = useMemo<Opt[]>(() => {
    const out: Opt[] = [];
    if (!trimmed) {
      history.items.forEach((text) => out.push({ kind: "recent", text }));
      trend.forEach((text) => out.push({ kind: "trend", text }));
      return out;
    }
    if (sug.didYouMean) out.push({ kind: "fix", text: sug.didYouMean });
    sug.titles.forEach((r) => out.push({ kind: "title", r, href: hrefFor(r.t) }));
    sug.people.forEach((hit) => out.push({ kind: "person", hit, href: hit.href }));
    sug.genres.forEach((g) => out.push({ kind: "genre", g, href: `/genres/${g.slug}` }));
    out.push({ kind: "all", text: trimmed });
    return out;
  }, [trimmed, sug, history.items, trend]);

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

  function finish(record?: string) {
    if (record) recordSearch(record);
    setOpen(false);
    setActive(-1);
    onNavigate?.();
  }

  function go(href: string, record?: string) {
    finish(record);
    router.push(href);
  }

  function activate(o: Opt) {
    if (o.kind === "fix") {
      setQ(o.text);
      setActive(-1);
      input.current?.focus();
    } else if (o.kind === "recent" || o.kind === "trend" || o.kind === "all") go(searchHref(o.text), o.text);
    else go(o.href, trimmed);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => (opts.length ? (a + 1) % opts.length : -1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => (opts.length ? (a - 1 + opts.length) % opts.length : -1));
    } else if (e.key === "Escape") {
      // type="search" clears itself on Escape and fires a change event that would reopen the list.
      e.preventDefault();
      setOpen(false);
      input.current?.blur();
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (open && active >= 0 && opts[active]) activate(opts[active]);
      else if (trimmed) go(searchHref(trimmed), trimmed);
    } else if (e.key === "Delete" && !trimmed && active >= 0 && opts[active]?.kind === "recent") {
      e.preventDefault();
      history.remove((opts[active] as Extract<Opt, { kind: "recent" }>).text);
      setActive(-1);
    }
  }

  const showList = open && opts.length > 0;
  const rowCls = (i: number) => cn("flex w-full items-center gap-3 rounded-xl p-2 text-left transition", i === active ? "bg-violet/15" : "hover:bg-violet/10");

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
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-mute [&::-webkit-search-cancel-button]:hidden"
        />
        {q ? (
          <button type="button" aria-label="Clear search" onClick={() => { setQ(""); setActive(-1); input.current?.focus(); }} className="grid size-6 shrink-0 place-items-center rounded-full bg-surface-2 text-ink-soft transition hover:text-ink">
            <Icon name="x" size={13} />
          </button>
        ) : (
          <kbd className="hidden rounded-md border border-line px-1.5 py-0.5 text-[0.65rem] font-semibold text-ink-mute xl:block">/</kbd>
        )}
      </div>

      {showList && (
        <div className="glass-panel absolute left-0 right-0 top-[calc(100%+0.6rem)] z-50 max-h-[70vh] min-w-[min(22rem,90vw)] overflow-y-auto overscroll-contain rounded-2xl p-1.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)] md:left-auto md:w-[26rem]">
          <ul id={listId} role="listbox" aria-label="Search suggestions">
            {opts.map((o, i) => {
              const showHeading = HEADINGS[o.kind] && opts[i - 1]?.kind !== o.kind;
              return (
                <li key={`${o.kind}-${i}`} role="presentation">
                  {showHeading && (
                    <div className="flex items-center justify-between px-2 pb-1 pt-2.5">
                      <p className="eyebrow text-[0.65rem]">{HEADINGS[o.kind]}</p>
                      {o.kind === "recent" && (
                        <button type="button" onClick={history.clear} className="text-xs font-bold text-violet hover:underline">Clear</button>
                      )}
                    </div>
                  )}
                  {o.kind === "all" && <div className="mx-2 my-1 border-t border-line" />}
                  <div id={`${listId}-${i}`} role="option" aria-selected={i === active} onMouseEnter={() => setActive(i)}>
                    {o.kind === "title" && (
                      <Link href={o.href} onClick={() => finish(trimmed)} className={rowCls(i)}>
                        <span className="poster block aspect-2/3 w-10 shrink-0 rounded-lg!">
                          <Artwork item={o.r.t} showTitle={false} className="size-full" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-bold"><Highlight text={o.r.t.title} query={q} /></span>
                          <span className="block truncate text-xs text-ink-mute">{kindLabel(o.r.t.kind)} · {metaLine(o.r.t)}</span>
                          {o.r.reasons[0] && <span className="block truncate text-xs font-semibold text-violet">{o.r.reasons[0]}</span>}
                        </span>
                        <Icon name="chevronRight" size={16} className="text-ink-mute" />
                      </Link>
                    )}
                    {o.kind === "person" && (
                      <Link href={o.href} onClick={() => finish(trimmed)} className={rowCls(i)}>
                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-violet to-magenta text-xs font-extrabold text-white" aria-hidden="true">{initials(o.hit.name)}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-bold"><Highlight text={o.hit.name} query={q} /></span>
                          <span className="block text-xs text-ink-mute">{o.hit.count} {o.hit.count === 1 ? "title" : "titles"}</span>
                        </span>
                        <Icon name="chevronRight" size={16} className="text-ink-mute" />
                      </Link>
                    )}
                    {o.kind === "genre" && (
                      <Link href={o.href} onClick={() => finish(trimmed)} className={rowCls(i)}>
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl text-white" style={{ background: `linear-gradient(135deg, ${o.g.colors[0]}, ${o.g.colors[1]})` }} aria-hidden="true"><Icon name="grid" size={17} /></span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-bold"><Highlight text={o.g.name} query={q} /></span>
                          <span className="block text-xs text-ink-mute">Browse genre</span>
                        </span>
                        <Icon name="chevronRight" size={16} className="text-ink-mute" />
                      </Link>
                    )}
                    {o.kind === "recent" && (
                      <div className={cn(rowCls(i), "pr-1")}>
                        <button type="button" tabIndex={-1} onClick={() => activate(o)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                          <Icon name="history" size={17} className="shrink-0 text-ink-mute" />
                          <span className="truncate text-sm font-semibold">{o.text}</span>
                        </button>
                        <button type="button" tabIndex={-1} aria-label={`Remove ${o.text} from recent searches`} onClick={() => history.remove(o.text)} className="grid size-8 shrink-0 place-items-center rounded-full text-ink-mute transition hover:bg-surface-2 hover:text-ink">
                          <Icon name="x" size={14} />
                        </button>
                      </div>
                    )}
                    {o.kind === "trend" && (
                      <button type="button" tabIndex={-1} onClick={() => activate(o)} className={rowCls(i)}>
                        <Icon name="flame" size={17} className="shrink-0 text-magenta" />
                        <span className="truncate text-sm font-semibold">{o.text}</span>
                      </button>
                    )}
                    {o.kind === "fix" && (
                      <button type="button" tabIndex={-1} onClick={() => activate(o)} className={rowCls(i)}>
                        <Icon name="sparkle" size={17} className="shrink-0 text-cyan" />
                        <span className="text-sm">Did you mean <strong className="font-extrabold text-violet">{o.text}</strong>?</span>
                      </button>
                    )}
                    {o.kind === "all" && (
                      <button type="button" tabIndex={-1} onClick={() => activate(o)} className={cn(rowCls(i), "justify-between font-semibold text-violet")}>
                        <span className="min-w-0 truncate text-sm">See all results for &ldquo;{o.text}&rdquo;</span>
                        <Icon name="arrowRight" size={16} />
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
          {trimmed && sug.titles.length === 0 && sug.people.length === 0 && sug.genres.length === 0 && (
            <p className="px-3 pb-3 pt-1 text-center text-sm text-ink-mute">Nothing found for &ldquo;{trimmed}&rdquo;. Try a genre, a title or a cast name.</p>
          )}
        </div>
      )}
    </div>
  );
}
