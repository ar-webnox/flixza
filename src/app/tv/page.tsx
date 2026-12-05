import type { Metadata } from "next";
import { byKind, byPopular, titlesById } from "@/lib/catalog";
import { CatalogView } from "@/components/catalog/CatalogView";
import { PageHeader } from "@/components/catalog/PageHeader";
import { PosterCard } from "@/components/catalog/PosterCard";
import { Rail } from "@/components/catalog/Rail";

export const metadata: Metadata = { title: "TV Shows", description: "Serialised stories worth losing a weekend to." };

export default function Page() {
  const items = byPopular(byKind("series"));
  const [art] = titlesById(["s1"]);
  return (
    <>
      <PageHeader eyebrow="Television" title="TV Shows" description="Serialised stories worth losing a weekend to." art={art} />
      <div className="flex flex-col gap-14 pb-4 md:gap-20">
        <Rail title="Series everyone is watching" eyebrow="Spotlight">
          {items.slice(0, 6).map((t) => <PosterCard key={t.id} item={t} />)}
        </Rail>
        <CatalogView items={items} />
      </div>
    </>
  );
}
