"use client";

import { GENRES, type GenreSlug } from "@/lib/catalog";
import type { MatchMode } from "@/lib/discovery";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { Popover } from "@/components/ui/Popover";

interface Props {
  selected: GenreSlug[];
  match: MatchMode;
  /** Titles available per genre under the current filters. */
  counts: Record<string, number>;
  onToggle: (slug: GenreSlug) => void;
  onMatch: (m: MatchMode) => void;
  onClear: () => void;
}

export function MatchToggle({ match, onMatch }: { match: MatchMode; onMatch: (m: MatchMode) => void }) {
  return (
    <div role="radiogroup" aria-label="Genre matching" className="inline-flex rounded-full bg-surface-2 p-0.5 text-xs font-bold">
      {(["any", "all"] as const).map((m) => (
        <button
          key={m}
          type="button"
          role="radio"
          aria-checked={match === m}
          onClick={() => onMatch(m)}
          className={cn("rounded-full px-3 py-1.5 transition", match === m ? "bg-accent text-on-accent" : "text-ink-soft hover:text-ink")}
        >
          {m === "any" ? "Match any" : "Match all"}
        </button>
      ))}
    </div>
  );
}

/** Dropdown with a checkable grid of every genre. */
export function GenreMultiSelect({ selected, match, counts, onToggle, onMatch, onClear }: Props) {
  const summary = selected.length === 0 ? "All genres" : selected.length === 1 ? GENRES.find((g) => g.slug === selected[0])?.name ?? "1 genre" : `${selected.length} genres`;
  return (
    <Popover
      label={`Genres: ${summary}`}
      align="left"
      buttonClassName="chip h-10 gap-2 pr-3"
      panelClassName="w-[min(26rem,92vw)] p-3"
      button={({ open }) => (
        <>
          <span className="text-ink-mute">Genre</span>
          <span className={cn("font-bold", selected.length ? "text-accent" : "text-ink")}>{summary}</span>
          <Icon name="chevronDown" size={14} className={cn("text-ink-mute transition-transform", open && "rotate-180")} />
        </>
      )}
    >
      {() => (
        <div>
          <div className="mb-3 flex items-center justify-between gap-2">
            <MatchToggle match={match} onMatch={onMatch} />
            {selected.length > 0 && (
              <button type="button" onClick={onClear} className="text-xs font-bold text-accent hover:underline">Clear</button>
            )}
          </div>
          <ul className="grid max-h-80 grid-cols-2 gap-1.5 overflow-y-auto pr-1" role="group" aria-label="Genres">
            {GENRES.map((g) => {
              const on = selected.includes(g.slug);
              const n = counts[g.slug] ?? 0;
              return (
                <li key={g.slug}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={on}
                    onClick={() => onToggle(g.slug)}
                    className={cn("flex w-full items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-sm font-semibold transition", on ? "border-accent bg-accent/15 text-ink" : "border-line text-ink-soft hover:border-line-strong hover:text-ink", n === 0 && !on && "opacity-45")}
                  >
                    <span className={cn("grid size-4 shrink-0 place-items-center rounded border", on ? "border-accent bg-accent text-on-accent" : "border-line-strong")}>
                      {on && <Icon name="check" size={11} strokeWidth={3} />}
                    </span>
                    <span className="flex-1 truncate">{g.name}</span>
                    <span className="text-xs font-medium text-ink-mute">{n}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </Popover>
  );
}
