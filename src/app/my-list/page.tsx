import type { Metadata } from "next";
import { Suspense } from "react";
import { LibraryView } from "@/components/catalog/LibraryView";
import { PageHeader } from "@/components/catalog/PageHeader";
import { PosterGridSkeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = { title: "My Library", description: "Your list, favorites and recently viewed titles, saved on this device." };

export default function MyListPage() {
  return (
    <>
      <PageHeader eyebrow="Your library" title="My Library" description="Your list, your favorites and what you looked at recently. Saved on this device." />
      <Suspense fallback={<div className="wrap"><PosterGridSkeleton count={6} /></div>}>
        <LibraryView />
      </Suspense>
    </>
  );
}
