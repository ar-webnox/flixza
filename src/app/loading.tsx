import { PageHeaderSkeleton, PosterGridSkeleton } from "@/components/ui/Skeleton";

/** Shown while a route's content streams in. Mirrors the page header + poster grid layout. */
export default function Loading() {
  return (
    <>
      <PageHeaderSkeleton withChips />
      <div className="wrap pb-4">
        <PosterGridSkeleton count={12} />
      </div>
    </>
  );
}
