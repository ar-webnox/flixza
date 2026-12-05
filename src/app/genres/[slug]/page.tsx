import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GENRES, byGenre, byPopular, getGenre } from "@/lib/catalog";
import { CatalogView } from "@/components/catalog/CatalogView";
import { PageHeader } from "@/components/catalog/PageHeader";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return GENRES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = getGenre(slug);
  return g ? { title: g.name, description: g.blurb } : {};
}

export default async function GenrePage({ params }: Props) {
  const { slug } = await params;
  const genre = getGenre(slug);
  if (!genre) notFound();
  const items = byPopular(byGenre(genre.slug));
  return (
    <>
      <PageHeader eyebrow="Genre" title={genre.name} description={genre.blurb} art={items[0]} />
      <CatalogView items={items} genreFilter={false} />
    </>
  );
}
