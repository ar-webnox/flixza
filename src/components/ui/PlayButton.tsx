"use client";

import { useState } from "react";
import type { Title } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";
import { PlaybackNotice } from "./PlaybackNotice";

/** Real button that opens an honest notice. The player itself is intentionally not implemented yet. */
export function PlayButton({ item, label = "Play", className }: { item: Title; label?: string; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={cn("btn btn-primary", className)} onClick={() => setOpen(true)}>
        <Icon name="play" size={18} />
        {label}
      </button>
      <PlaybackNotice open={open} onClose={() => setOpen(false)} item={item} />
    </>
  );
}
