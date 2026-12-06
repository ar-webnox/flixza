import type { Metadata } from "next";
import { GENRES } from "@/lib/catalog";
import { GenreDirectory } from "@/components/catalog/GenreDirectory";
import { PageHeader } from "@/components/catalog/PageHeader";

export const metadata: Metadata = {
  title: "Genres",
  description: `Browse all ${GENRES.length} FLIXZA genres across movies, TV shows and anime.`,
};

export default function GenresPage() {
  return (
    <>
      <PageHeader eyebrow="Explore" title="Genres" description={`${GENRES.length} genres across movies, series and anime. Pick a mood and let the neon lead the way.`} />
      <div className="pb-4"><GenreDirectory /></div>
    </>
  );
}
