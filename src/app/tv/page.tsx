import type { Metadata } from "next";
import { KindPage } from "@/components/catalog/KindPage";

export const metadata: Metadata = { title: "TV Shows", description: "Serialised stories worth losing a weekend to." };

export default function Page() {
  return <KindPage kind="series" eyebrow="Television" title="TV Shows" description="Serialised stories worth losing a weekend to." artId="s1" />;
}
