import Link from "next/link";
import { GENRES, byKind, byPopular, featured, titlesById, topTen, trending } from "@/lib/catalog";
import { GenreTiles } from "@/components/catalog/GenreTiles";
import { PosterCard } from "@/components/catalog/PosterCard";
import { Rail } from "@/components/catalog/Rail";
import { TopTenRail } from "@/components/catalog/TopTenRail";
import { Hero } from "@/components/home/Hero";
import { Spotlight } from "@/components/home/Spotlight";

export default function HomePage() {
  const [lead, s1, s2] = titlesById(["s2", "a4", "m2"]);
  const newest = [...byKind("movie")].sort((a, b) => b.year - a.year || b.score - a.score);

  return (
    <>
      <Hero items={featured()} />
      <div className="flex flex-col gap-16 pb-4 pt-8 md:gap-24 md:pt-12">
        <nav aria-label="Browse by genre" className="wrap">
          <div className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 py-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
            <span className="eyebrow mr-2 hidden shrink-0 self-center md:inline-flex">Jump into</span>
            {GENRES.map((g) => (
              <Link key={g.slug} href={`/genres/${g.slug}`} className="chip">{g.name}</Link>
            ))}
          </div>
        </nav>

        <Rail title="Trending now" eyebrow="Right now" href="/search" hrefLabel="Explore">
          {trending().map((t) => <PosterCard key={t.id} item={t} />)}
        </Rail>

        <TopTenRail items={topTen()} />

        <Spotlight lead={lead} side={[s1, s2]} />

        <Rail title="Fresh on the big screen" eyebrow="Movies" href="/movies">
          {newest.map((t) => <PosterCard key={t.id} item={t} />)}
        </Rail>

        <Rail title="Binge-worthy series" eyebrow="TV Shows" href="/tv">
          {byPopular(byKind("series")).map((t) => <PosterCard key={t.id} item={t} />)}
        </Rail>

        <Rail title="Anime this season" eyebrow="Anime" href="/anime">
          {byPopular(byKind("anime")).map((t) => <PosterCard key={t.id} item={t} />)}
        </Rail>

        <section className="wrap" aria-labelledby="genres-h">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <p className="eyebrow mb-1.5 text-cyan">Pick a mood</p>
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
