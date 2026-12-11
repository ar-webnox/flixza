import { PosterGridSkeleton, Skeleton } from "@/components/ui/Skeleton";

/** Shown while the search page reads the URL. Mirrors the real layout so nothing jumps. */
export function SearchSkeleton() {
  return (
    <div className="wrap" role="status" aria-label="Loading search">
      <Skeleton className="mx-auto h-14 max-w-3xl rounded-full md:h-16" />
      <div className="mt-10 flex justify-center gap-2.5" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-9 w-20 rounded-full" />)}
      </div>
      <PosterGridSkeleton count={6} className="mt-12" />
    </div>
  );
}
