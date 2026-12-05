import type { Metadata } from "next";
import { byKind, byPopular, titlesById } from "@/lib/catalog";
import { CatalogView } from "@/components/catalog/CatalogView";
import { PageHeader } from "@/components/catalog/PageHeader";
import { PosterCard } from "@/components/catalog/PosterCard";
import { Rail } from "@/components/catalog/Rail";

export const metadata: Metadata = { title: "Anime", description: "Hand-crafted worlds, bold style and big feelings." };

export default function Page() {
  const items = byPopular(byKind("anime"));
  const [art] = titlesById(["a1"]);
  return (
    <>
      <PageHeader eyebrow="Animation" title="Anime" description="Hand-crafted worlds, bold style and big feelings." art={art} />
      <div className="flex flex-col gap-14 pb-4 md:gap-20">
        <Rail title="Anime in the spotlight" eyebrow="Spotlight">
          {items.slice(0, 6).map((t) => <PosterCard key={t.id} item={t} />)}
        </Rail>
        <CatalogView items={items} />
      </div>
    </>
  );
}
