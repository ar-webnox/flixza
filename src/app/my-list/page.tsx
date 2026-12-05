import type { Metadata } from "next";
import { PageHeader } from "@/components/catalog/PageHeader";
import { MyListView } from "@/components/catalog/MyListView";

export const metadata: Metadata = { title: "My List", description: "Titles you saved on this device." };

export default function MyListPage() {
  return (
    <>
      <PageHeader eyebrow="Your library" title="My List" description="Everything you saved, ready when you are. Stored on this device." />
      <MyListView />
    </>
  );
}
