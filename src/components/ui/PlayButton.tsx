"use client";

import { useRef } from "react";
import type { Title } from "@/lib/catalog";
import { Artwork } from "./Artwork";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";

/**
 * Step 01 ships no streaming. The button is real and opens an honest notice;
 * the player is intentionally not implemented yet.
 */
export function PlayButton({ item, label = "Play", className }: { item: Title; label?: string; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className={cn("btn btn-primary", className)} onClick={() => ref.current?.showModal()}>
        <Icon name="play" size={18} />
        {label}
      </button>
      <dialog
        ref={ref}
        className="flx-dialog"
        aria-labelledby={`play-${item.id}`}
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <div className="relative aspect-video">
          <Artwork item={item} variant="backdrop" className="absolute inset-0 size-full" />
          <div className="absolute inset-0 bg-linear-to-t from-surface via-transparent to-black/20" />
          <button
            type="button"
            aria-label="Close"
            onClick={() => ref.current?.close()}
            className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-black/50 text-white backdrop-blur transition hover:bg-black/70"
          >
            <Icon name="x" size={18} />
          </button>
        </div>
        <div className="p-6 pt-2 sm:p-8 sm:pt-3">
          <p className="eyebrow">Playback preview</p>
          <h2 id={`play-${item.id}`} className="mt-2 text-2xl font-extrabold">
            {item.title}
          </h2>
          <p className="mt-2 text-ink-soft">
            FLIXZA Step 01 is the brand and interface foundation. Video playback is deliberately not part of this
            build – the player arrives in a later step.
          </p>
          <div className="mt-6 flex justify-end">
            <button type="button" className="btn btn-glass btn-sm" onClick={() => ref.current?.close()}>
              Got it
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
