import type { Metadata } from "next";
import { KindPage } from "@/components/catalog/KindPage";

export const metadata: Metadata = { title: "Movies", description: "Feature films from quiet dramas to full-throttle sci-fi." };

export default function Page() {
  return <KindPage kind="movie" eyebrow="Cinema" title="Movies" description="Feature films from quiet dramas to full-throttle sci-fi." artId="m3" />;
}
