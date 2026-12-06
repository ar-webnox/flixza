import type { Metadata } from "next";
import { Suspense } from "react";
import { titlesById } from "@/lib/catalog";
import { CollectionTiles } from "@/components/catalog/CollectionTiles";
import { Explorer } from "@/components/catalog/Explorer";
import { ExplorerFallback } from "@/components/catalog/ExplorerFallback";
import { PageHeader } from "@/components/catalog/PageHeader";

export const metadata: Metadata = {
  title: "Explore",
  description: "Every movie, series and anime on FLIXZA. Filter by genre, year, rating and age, then sort your way.",
};

export default function ExplorePage() {
  const [art] = titlesById(["m6"]);
  return (
    <>
      <PageHeader eyebrow="Discover" title="Explore" description="Every movie, series and anime in one place. Filter by genre, year, rating and age, then sort it your way." art={art} />
      <div className="flex flex-col gap-12 pb-4 md:gap-16">
        <CollectionTiles />
        <Suspense fallback={<ExplorerFallback />}>
          <Explorer showTypeTabs heading={{ eyebrow: "The full catalogue", title: "Browse everything" }} />
        </Suspense>
      </div>
    </>
  );
}
