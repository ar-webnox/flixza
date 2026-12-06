import type { Kind } from "@/lib/catalog";
import { KIND_NOUN, KIND_PATH, sectionPopular, sectionRecent, sectionTopRated, sectionTrending, sectionUpcoming } from "@/lib/discovery";
import type { IconName } from "@/components/ui/Icon";
import { PosterCard } from "./PosterCard";
import { Rail } from "./Rail";
import { WideCard } from "./WideCard";

export interface SectionDef {
  id: string;
  label: string;
  icon: IconName;
}

export const SECTIONS: SectionDef[] = [
  { id: "trending", label: "Trending", icon: "flame" },
  { id: "upcoming", label: "Coming soon", icon: "calendar" },
  { id: "popular", label: "Popular", icon: "sparkle" },
  { id: "top-rated", label: "Top rated", icon: "trophy" },
  { id: "recent", label: "Recently added", icon: "clock" },
];

/** The five editorial rails, scoped to one content type or to everything. */
export function DiscoverySections({ kind }: { kind?: Kind }) {
  const noun = KIND_NOUN[kind ?? "all"];
  const target = (qs: string) => (kind ? `${KIND_PATH[kind]}?${qs}#browse` : `/explore?${qs}`);
  const upcoming = sectionUpcoming(kind);

  return (
    <>
      <Rail id="trending" icon="flame" eyebrow="Trending" title={`Trending ${noun} this week`} href={target("sort=trending")}>
        {sectionTrending(kind).map((t) => <PosterCard key={t.id} item={t} />)}
      </Rail>

      {upcoming.length > 0 && (
        <Rail id="upcoming" icon="calendar" eyebrow="Coming soon" title="Premiering soon" href={target("status=upcoming&sort=soonest")} hrefLabel="See schedule">
          {upcoming.map((t) => <WideCard key={t.id} item={t} caption="release" />)}
        </Rail>
      )}

      <Rail id="popular" icon="sparkle" eyebrow="Popular" title={`Most popular ${noun}`} href={target("sort=popular")}>
        {sectionPopular(kind).map((t) => <PosterCard key={t.id} item={t} />)}
      </Rail>

      <Rail id="top-rated" icon="trophy" eyebrow="Top rated" title={`Highest rated ${noun}`} href={target("sort=top")}>
        {sectionTopRated(kind).map((t) => <PosterCard key={t.id} item={t} />)}
      </Rail>

      <Rail id="recent" icon="clock" eyebrow="Recently added" title="Just landed on FLIXZA" href={target("sort=added")}>
        {sectionRecent(kind, 12).map((t) => <WideCard key={t.id} item={t} caption="added" />)}
      </Rail>
    </>
  );
}
