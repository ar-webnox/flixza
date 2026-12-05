import type { Metadata } from "next";
import { byKind, byPopular, titlesById } from "@/lib/catalog";
import { CatalogView } from "@/components/catalog/CatalogView";
import { PageHeader } from "@/components/catalog/PageHeader";
import { PosterCard } from "@/components/catalog/PosterCard";
import { Rail } from "@/components/catalog/Rail";

export const metadata: Metadata = { title: "Movies", description: "Feature films from quiet dramas to full-throttle sci-fi." };

export default function Page() {
  const items = byPopular(byKind("movie"));
  const [art] = titlesById(["m3"]);
  return (
    <>
      <PageHeader eyebrow="Cinema" title="Movies" description="Feature films from quiet dramas to full-throttle sci-fi." art={art} />
      <div className="flex flex-col gap-14 pb-4 md:gap-20">
        <Rail title="Most talked about" eyebrow="Spotlight">
          {items.slice(0, 6).map((t) => <PosterCard key={t.id} item={t} />)}
        </Rail>
        <CatalogView items={items} />
      </div>
    </>
  );
}
