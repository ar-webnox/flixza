"use client";

import { useState } from "react";
import type { Title } from "@/lib/catalog";
import { isValidTrailer } from "@/lib/trailers";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { TeaserDialog } from "./TeaserDialog";
import { TrailerDialog } from "./TrailerDialog";

/**
 * "Watch trailer" appears only for titles that carry valid, licensed trailer metadata.
 * Everything else gets the in-app animated teaser, labelled as such.
 */
export function TrailerButton({ item, className }: { item: Title; className?: string }) {
  const [open, setOpen] = useState(false);
  const trailer = isValidTrailer(item.trailer) ? item.trailer : null;
  return (
    <>
      <button type="button" className={cn("btn btn-glass", className)} onClick={() => setOpen(true)} aria-haspopup="dialog">
        <Icon name="film" size={18} />
        {trailer ? "Watch trailer" : "Watch teaser"}
      </button>
      {trailer ? (
        <TrailerDialog open={open} onClose={() => setOpen(false)} item={item} trailer={trailer} />
      ) : (
        <TeaserDialog open={open} onClose={() => setOpen(false)} item={item} />
      )}
    </>
  );
}
