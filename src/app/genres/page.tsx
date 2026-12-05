import type { Metadata } from "next";
import { GenreTiles } from "@/components/catalog/GenreTiles";
import { PageHeader } from "@/components/catalog/PageHeader";

export const metadata: Metadata = { title: "Genres", description: "Browse FLIXZA by genre." };

export default function GenresPage() {
  return (
    <>
      <PageHeader eyebrow="Explore" title="Genres" description="Choose a mood and let the neon lead the way." />
      <div className="wrap pb-4"><GenreTiles /></div>
    </>
  );
}
