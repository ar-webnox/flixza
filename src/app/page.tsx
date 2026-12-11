import Link from "next/link";
import { GENRES, featured, titlesById, topTen } from "@/lib/catalog";
import { sectionPopular, sectionRecent, sectionTopRated, sectionTrending, sectionUpcoming } from "@/lib/discovery";
import { GenreTiles } from "@/components/catalog/GenreTiles";
import { PosterCard } from "@/components/catalog/PosterCard";
import { Rail } from "@/components/catalog/Rail";
import { TopTenRail } from "@/components/catalog/TopTenRail";
import { WideCard } from "@/components/catalog/WideCard";
import { Hero } from "@/components/home/Hero";
import { PersonalRails } from "@/components/home/PersonalRails";
import { Spotlight } from "@/components/home/Spotlight";

export default function HomePage() {
  const [lead, s1, s2] = titlesById(["s2", "a4", "m2"]);

  return (
    <>
      <Hero items={featured()} />
      <div className="flex flex-col gap-16 pb-4 pt-8 md:gap-24 md:pt-12">
        <nav aria-label="Browse by genre" className="wrap">
          <div className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 py-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
            <span className="eyebrow mr-2 hidden shrink-0 self-center md:inline-flex">Jump into</span>
            {GENRES.slice(0, 10).map((g) => (
              <Link key={g.slug} href={`/genres/${g.slug}`} className="chip">{g.name}</Link>
            ))}
            <Link href="/genres" className="chip" data-active="true">All {GENRES.length} genres</Link>
          </div>
        </nav>

        <Rail icon="flame" title="Trending now" eyebrow="Right now" href="/explore?sort=trending" hrefLabel="Explore">
          {sectionTrending().map((t) => <PosterCard key={t.id} item={t} />)}
        </Rail>

        <PersonalRails />

        <TopTenRail items={topTen()} />

        <Rail icon="calendar" title="Coming soon" eyebrow="On the calendar" href="/explore?status=upcoming&sort=soonest" hrefLabel="See schedule">
          {sectionUpcoming().map((t) => <WideCard key={t.id} item={t} caption="release" />)}
        </Rail>

        <Spotlight lead={lead} side={[s1, s2]} />

        <Rail icon="trophy" title="Top rated" eyebrow="Critics and viewers agree" href="/explore?sort=top">
          {sectionTopRated().map((t) => <PosterCard key={t.id} item={t} />)}
        </Rail>

        <Rail icon="clock" title="Just landed" eyebrow="Recently added" href="/explore?sort=added">
          {sectionRecent(undefined, 12).map((t) => <WideCard key={t.id} item={t} caption="added" />)}
        </Rail>

        <Rail title="Fresh on the big screen" eyebrow="Movies" href="/movies">
          {sectionPopular("movie").map((t) => <PosterCard key={t.id} item={t} />)}
        </Rail>

        <Rail title="Binge-worthy series" eyebrow="TV Shows" href="/tv">
          {sectionPopular("series").map((t) => <PosterCard key={t.id} item={t} />)}
        </Rail>

        <Rail title="Anime this season" eyebrow="Anime" href="/anime">
          {sectionPopular("anime").map((t) => <PosterCard key={t.id} item={t} />)}
        </Rail>

        <section className="wrap" aria-labelledby="genres-h">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <p className="eyebrow mb-1.5 text-accent-2">Pick a mood</p>
              <h2 id="genres-h" className="text-xl font-extrabold sm:text-2xl md:text-[1.7rem]">Browse by genre</h2>
            </div>
            <Link href="/genres" className="text-sm font-semibold text-ink-soft transition hover:text-ink">All genres</Link>
          </div>
          <GenreTiles limit={10} />
        </section>
      </div>
    </>
  );
}
