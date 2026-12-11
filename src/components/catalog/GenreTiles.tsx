import Link from "next/link";
import { GENRES, byGenre, type GenreSlug } from "@/lib/catalog";

const MOODS: Array<[string, GenreSlug[]]> = [
  ["Raise your pulse", ["action", "adventure", "thriller", "sports", "mecha"]],
  ["Leave this world", ["sci-fi", "fantasy", "horror"]],
  ["Feel something", ["drama", "romance", "comedy", "family", "slice-of-life"]],
  ["Follow the truth", ["mystery", "crime", "historical", "documentary"]],
];

/** Genres arranged by what you are in the mood for. */
export function GenreTiles({ limit }: { limit?: number }) {
  const perMood = limit ? 4 : 5;
  return (
    <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {MOODS.map(([mood, slugs]) => (
        <section key={mood} aria-label={mood}>
          <h3 className="mb-2 text-xl font-bold">{mood}</h3>
          <ul>
            {slugs.slice(0, perMood).map((slug) => {
              const g = GENRES.find((x) => x.slug === slug)!;
              return (
                <li key={slug} className="border-t border-line">
                  <Link href={`/genres/${slug}`} className="flex min-h-12 items-center justify-between gap-3 text-ink-soft transition-colors hover:text-accent">
                    <span className="font-semibold">{g.name}</span>
                    <span className="text-sm tabular-nums text-ink-mute">{byGenre(slug).length}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
