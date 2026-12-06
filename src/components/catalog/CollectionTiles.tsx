import Link from "next/link";
import { sectionRecent, sectionTopRated, sectionTrending, sectionUpcoming } from "@/lib/discovery";
import type { Title } from "@/lib/catalog";
import { Artwork } from "@/components/ui/Artwork";
import { Icon, type IconName } from "@/components/ui/Icon";

interface Collection {
  href: string;
  title: string;
  blurb: string;
  icon: IconName;
  colors: [string, string];
  items: Title[];
}

const COLLECTIONS: Collection[] = [
  { href: "/explore?sort=trending", title: "Trending now", blurb: "Rising fastest this week", icon: "flame", colors: ["#6d3bf0", "#d946c0"], items: sectionTrending(undefined, 3) },
  { href: "/explore?sort=top", title: "Top rated", blurb: "The highest scores on FLIXZA", icon: "trophy", colors: ["#1d4ed8", "#7c3aed"], items: sectionTopRated(undefined, 3) },
  { href: "/explore?status=upcoming&sort=soonest", title: "Coming soon", blurb: "Premieres on the calendar", icon: "calendar", colors: ["#0e7490", "#4f46e5"], items: sectionUpcoming(undefined, 3) },
  { href: "/explore?sort=added", title: "Recently added", blurb: "Fresh to the catalogue", icon: "clock", colors: ["#be185d", "#ea580c"], items: sectionRecent(undefined, 3) },
];

export function CollectionTiles() {
  return (
    <ul className="wrap grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 xl:grid-cols-4" aria-label="Collections">
      {COLLECTIONS.map((c) => (
        <li key={c.href}>
          <Link
            href={c.href}
            className="group relative flex h-36 items-end justify-between overflow-hidden rounded-3xl p-5 text-white shadow-[var(--shadow-card)] ring-1 ring-white/10 transition duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-glow)] md:h-40"
            style={{ background: `linear-gradient(125deg, ${c.colors[0]}, ${c.colors[1]})` }}
          >
            <div className="relative z-1">
              <span className="mb-2 grid size-9 place-items-center rounded-xl bg-white/20 backdrop-blur"><Icon name={c.icon} size={18} /></span>
              <h3 className="font-display text-xl font-extrabold leading-tight">{c.title}</h3>
              <p className="text-xs text-white/80">{c.blurb}</p>
            </div>
            <div className="absolute -bottom-7 -right-3 flex" aria-hidden="true">
              {c.items.map((t, i) => (
                <div
                  key={t.id}
                  className="-ml-6 w-[4.25rem] overflow-hidden rounded-xl shadow-xl ring-1 ring-white/25 transition duration-500 group-hover:-translate-y-2"
                  style={{ transform: `rotate(${(i - 1) * 7}deg) translateY(${Math.abs(i - 1) * 8}px)`, aspectRatio: "2 / 3" }}
                >
                  <Artwork item={t} showTitle={false} className="size-full" />
                </div>
              ))}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
