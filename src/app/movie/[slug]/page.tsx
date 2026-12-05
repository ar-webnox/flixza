import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATALOG, getTitle } from "@/lib/catalog";
import { TitleDetails } from "@/components/details/TitleDetails";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CATALOG.filter((t) => t.kind === "movie").map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = getTitle("movie", slug);
  return t ? { title: t.title, description: t.tagline + " " + t.synopsis.slice(0, 120) + "…" } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const item = getTitle("movie", slug);
  if (!item) notFound();
  return <TitleDetails item={item} />;
}
