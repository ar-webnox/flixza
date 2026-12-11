import Link from "next/link";
import { formatDate, genreName, hrefFor, isNew, isRated, isUpcoming, kindLabel, metaLine, type Title } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { Artwork } from "@/components/ui/Artwork";
import { Icon } from "@/components/ui/Icon";
import { FavoriteButton } from "@/components/ui/FavoriteButton";
import { MyListButton } from "@/components/ui/MyListButton";
import type { ReactNode } from "react";

interface Props {
  item: Title;
  /** Fill the parent width (grids) instead of using fixed rail widths. */
  fluid?: boolean;
  priority?: boolean;
  className?: string;
  /** Short line under the meta row, e.g. why a search result matched. */
  note?: string;
  /** Extra round button stacked under the standard actions (e.g. remove from history). */
  extraAction?: ReactNode;
}

export function PosterCard({ item, fluid = false, className, note, extraAction }: Props) {
  const upcoming = isUpcoming(item);
  const fresh = isNew(item);
  return (
    <article
      className={cn(
        "group relative snap-start",
        fluid ? "w-full" : "w-34 shrink-0 sm:w-40 md:w-44 lg:w-48 xl:w-52",
        className,
      )}
    >
      <div className="poster aspect-2/3">
        <Artwork item={item} className="absolute inset-0 size-full" />
        <Link href={hrefFor(item)} className="absolute inset-0 z-1 rounded-[inherit]" aria-label={`${item.title}, ${kindLabel(item.kind)}, ${upcoming ? "coming " + formatDate(item.released) : item.year}`} />
        <div className="poster-actions absolute right-2.5 top-2.5 z-10 flex flex-col gap-2">
          <MyListButton id={item.id} title={item.title} variant="card" />
          <FavoriteButton id={item.id} title={item.title} />
          {extraAction}
        </div>

        {/* Hover preview (pointer devices only) */}
        <div className="poster-preview" aria-hidden="true">
          <p className="flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-wide text-white/75">
            <span className="rounded border border-white/35 px-1 py-px leading-tight">{item.maturity}</span>
            <span className="truncate">{metaLine(item)}</span>
          </p>
          <p className="mt-2 line-clamp-3 text-xs leading-snug text-white/90">{item.synopsis}</p>
          <ul className="mt-2.5 flex flex-wrap gap-1">
            {item.genres.slice(0, 3).map((g) => (
              <li key={g} className="rounded-full bg-white/15 px-2 py-0.5 text-[0.65rem] font-semibold text-white">{genreName(g)}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-3 px-0.5">
        <h3 className="truncate text-[0.95rem] font-bold leading-tight tracking-tight">{item.title}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-mute">
          {upcoming && <span className="badge badge-soon">Soon</span>}
          {fresh && <span className="badge badge-new">New</span>}
          {isRated(item) && (
            <span className="flex shrink-0 items-center gap-0.5 font-bold text-ink-soft">
              <Icon name="star" size={11} className="text-[#f5b82e]" />
              {item.score.toFixed(1)}
            </span>
          )}
          <span className="truncate">
            {upcoming ? formatDate(item.released) : item.year} · {genreName(item.genres[0])}
          </span>
        </p>
        {note && <p className="mt-1 truncate text-xs font-semibold text-violet">{note}</p>}
      </div>
    </article>
  );
}
