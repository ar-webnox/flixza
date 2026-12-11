"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/ui/ErrorState";

/** Route-level error boundary: keeps the header and footer, replaces only the broken page. */
export default function RouteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="wrap pb-10 pt-32 md:pt-40">
      <ErrorState onRetry={reset} detail={error.digest} />
    </div>
  );
}
