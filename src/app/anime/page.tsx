import type { Metadata } from "next";
import { KindPage } from "@/components/catalog/KindPage";

export const metadata: Metadata = { title: "Anime", description: "Hand-crafted worlds, bold style and big feelings." };

export default function Page() {
  return <KindPage kind="anime" eyebrow="Animation" title="Anime" description="Hand-crafted worlds, bold style and big feelings." artId="a1" />;
}
