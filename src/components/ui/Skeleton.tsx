import { cn } from "@/lib/utils";

/** Shimmering placeholder block. Decorative: pair with a labelled wrapper. */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("skeleton rounded-xl", className)} />;
}

export function PosterGridSkeleton({ count = 12, className }: { count?: number; className?: string }) {
  return (
    <div role="status" aria-label="Loading titles" className={className}>
      <ul className="poster-grid" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <li key={i}>
            <Skeleton className="aspect-2/3 rounded-[1.1rem]" />
            <Skeleton className="mt-3 h-4 w-3/4" />
            <Skeleton className="mt-2 h-3 w-1/2" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PageHeaderSkeleton({ withChips = false }: { withChips?: boolean }) {
  return (
    <div className="wrap pb-10 pt-28 md:pb-14 md:pt-36" aria-hidden="true">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="mt-4 h-14 w-64 max-w-full md:h-20 md:w-96" />
      <Skeleton className="mt-5 h-4 w-full max-w-md" />
      <Skeleton className="mt-2 h-4 w-2/3 max-w-sm" />
      {withChips && (
        <div className="mt-7 flex gap-2">
          {[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-9 w-24 rounded-full" />)}
        </div>
      )}
    </div>
  );
}

export function RailSkeleton() {
  return (
    <div className="wrap" aria-hidden="true">
      <Skeleton className="mb-5 h-7 w-56" />
      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: 7 }, (_, i) => <Skeleton key={i} className="aspect-2/3 w-40 shrink-0 rounded-[1.1rem] md:w-48" />)}
      </div>
    </div>
  );
}

export function ToolbarSkeleton() {
  return <Skeleton className="h-14 rounded-2xl" />;
}
