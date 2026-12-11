import Link from "next/link";
import { formatDate, genreName, hrefFor, isUpcoming, kindLabel, type Title } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { Artwork } from "@/components/ui/Artwork";
import { Icon } from "@/components/ui/Icon";
import { FavoriteButton } from "@/components/ui/FavoriteButton";
import { MyListButton } from "@/components/ui/MyListButton";

interface Props {
  item: Title;
  /** "release" shows the premiere date, "added" shows when the title arrived. */
  caption?: "release" | "added";
  className?: string;
}

/** 16:9 editorial card used for upcoming and freshly added titles. */
export function WideCard({ item, caption = "release", className }: Props) {
  const upcoming = isUpcoming(item);
  const label = caption === "added" ? `Added ${formatDate(item.added)}` : upcoming ? `Premieres ${formatDate(item.released)}` : formatDate(item.released);
  return (
    <article className={cn("group relative w-72 shrink-0 snap-start sm:w-80 md:w-88", className)}>
      <div className="poster aspect-video text-white">
        <Artwork item={item} variant="backdrop" className="absolute inset-0 size-full transition duration-700 ease-out group-hover:scale-105" />
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-black/25" />
        <Link href={hrefFor(item)} className="absolute inset-0 z-1 rounded-[inherit]" aria-label={`${item.title}, ${kindLabel(item.kind)}. ${label}`} />
        <span className={cn("absolute left-3 top-3 z-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.68rem] font-bold backdrop-blur-md", upcoming ? "bg-accent-2/90 text-[#04222a]" : "bg-black/55 text-white")}>
          <Icon name="calendar" size={12} />
          {label}
        </span>
        <div className="poster-actions absolute right-3 top-3 z-10 flex gap-2">
          <MyListButton id={item.id} title={item.title} variant="card" />
          <FavoriteButton id={item.id} title={item.title} />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-2 p-4">
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-white/70">
            {kindLabel(item.kind)} · {item.genres.slice(0, 2).map(genreName).join(" / ")}
          </p>
          <h3 className="mt-1 font-display text-xl font-extrabold leading-tight">{item.title}</h3>
          <p className="mt-1 line-clamp-1 text-xs text-white/80">{item.tagline}</p>
        </div>
      </div>
    </article>
  );
}
