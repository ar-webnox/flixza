import Link from "next/link";
import type { Title } from "@/lib/catalog";
import { hrefFor } from "@/lib/catalog";
import { Artwork } from "@/components/ui/Artwork";
import { Rail } from "./Rail";

export function TopTenRail({ items }: { items: Title[] }) {
  return (
    <Rail title="Top 10 on FLIXZA today" eyebrow="The pulse">
      {items.map((item, i) => (
        <Link
          key={item.id}
          href={hrefFor(item)}
          aria-label={`Number ${i + 1}: ${item.title}`}
          className="group relative flex shrink-0 snap-start items-end"
        >
          <span
            aria-hidden="true"
            className="stroke-numeral -mr-5 select-none pb-1 text-[8.5rem] sm:-mr-7 sm:text-[10.5rem] md:text-[12rem]"
          >
            {i + 1}
          </span>
          <div className="poster relative aspect-2/3 w-28 sm:w-32 md:w-40">
            <Artwork item={item} className="absolute inset-0 size-full" />
          </div>
        </Link>
      ))}
    </Rail>
  );
}
