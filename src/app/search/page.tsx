import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchView } from "@/components/catalog/SearchView";

export const metadata: Metadata = { title: "Search", description: "Search movies, series and anime on FLIXZA." };

export default function SearchPage() {
  return (
    <div className="pb-4 pt-28 md:pt-36">
      <div className="wrap mb-8 text-center">
        <p className="eyebrow justify-center text-violet">Find your next watch</p>
        <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl md:text-6xl">Search</h1>
      </div>
      <Suspense fallback={<div className="wrap"><div className="mx-auto h-16 max-w-3xl animate-pulse rounded-full bg-surface-2" /></div>}>
        <SearchView />
      </Suspense>
    </div>
  );
}
