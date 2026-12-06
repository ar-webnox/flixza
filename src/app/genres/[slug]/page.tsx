import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { GENRES, byGenre, genreName, getGenre } from "@/lib/catalog";
import { genreStats, relatedGenres, sortTitles } from "@/lib/discovery";
import { Explorer } from "@/components/catalog/Explorer";
import { ExplorerFallback } from "@/components/catalog/ExplorerFallback";
import { PageHeader } from "@/components/catalog/PageHeader";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return GENRES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = getGenre(slug);
  return g ? { title: `${g.name} movies, series and anime`, description: g.blurb } : {};
}

export default async function GenrePage({ params }: Props) {
  const { slug } = await params;
  const genre = getGenre(slug);
  if (!genre) notFound();

  const stats = genreStats(genre.slug);
  const art = sortTitles(byGenre(genre.slug), "popular")[0];
  const related = relatedGenres(genre.slug);
  const base = { genres: [genre.slug] };
  const facts = [
    `${stats.total} titles`,
    stats.movie > 0 && `${stats.movie} ${stats.movie === 1 ? "movie" : "movies"}`,
    stats.series > 0 && `${stats.series} series`,
    stats.anime > 0 && `${stats.anime} anime`,
  ].filter(Boolean) as string[];

  return (
    <>
      <PageHeader eyebrow="Genre" title={genre.name} description={genre.blurb} art={art}>
        <ul className="flex flex-wrap gap-2 text-sm font-bold" aria-label="Genre statistics">
          {facts.map((f) => (
            <li key={f} className="glass rounded-full px-3.5 py-1.5">{f}</li>
          ))}
        </ul>
        {related.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="eyebrow mr-1">Often paired with</span>
            {related.map((g) => (
              <Link key={g} href={`/genres/${g}`} className="chip">{genreName(g)}</Link>
            ))}
          </div>
        )}
      </PageHeader>
      <div className="pb-4">
        <Suspense fallback={<ExplorerFallback base={base} />}>
          <Explorer base={base} lock={{ genres: true }} showTypeTabs />
        </Suspense>
      </div>
    </>
  );
}
