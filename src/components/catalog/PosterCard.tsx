import Link from "next/link";
import { genreName, hrefFor, kindLabel, type Title } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { Artwork } from "@/components/ui/Artwork";
import { Icon } from "@/components/ui/Icon";
import { MyListButton } from "@/components/ui/MyListButton";

interface Props {
  item: Title;
  /** Fill the parent width (grids) instead of using fixed rail widths. */
  fluid?: boolean;
  priority?: boolean;
  className?: string;
}

export function PosterCard({ item, fluid = false, className }: Props) {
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
        <Link href={hrefFor(item)} className="absolute inset-0 z-1 rounded-[inherit]" aria-label={`${item.title} – ${kindLabel(item.kind)}, ${item.year}`} />
        <div className="absolute right-2.5 top-2.5 z-10 translate-y-1 opacity-100 transition duration-300 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100">
          <MyListButton id={item.id} title={item.title} variant="card" />
        </div>
      </div>
      <div className="mt-3 px-0.5">
        <h3 className="truncate text-[0.95rem] font-bold leading-tight tracking-tight">{item.title}</h3>
        <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-ink-mute">
          <span className="flex shrink-0 items-center gap-0.5 font-bold text-ink-soft">
            <Icon name="star" size={11} className="text-[#f5b82e]" />
            {item.score.toFixed(1)}
          </span>
          <span className="truncate">
            {item.year} · {genreName(item.genres[0])}
          </span>
        </p>
      </div>
    </article>
  );
}
