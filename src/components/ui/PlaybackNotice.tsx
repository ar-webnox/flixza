"use client";

import { useRef } from "react";
import type { Title } from "@/lib/catalog";
import { Artwork } from "./Artwork";
import { Icon } from "./Icon";
import { useDialogOpen } from "./useDialogOpen";

interface Props {
  open: boolean;
  onClose: () => void;
  item: Title;
  /** What the viewer tried to play, e.g. "S1 E3 · Silent Signal". */
  label?: string;
}

/**
 * FLIXZA ships no streaming. Every Play control opens this notice instead of pretending to play.
 */
export function PlaybackNotice({ open, onClose, item, label }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useDialogOpen(ref, open);

  return (
    <dialog
      ref={ref}
      className="flx-dialog"
      aria-labelledby={`play-${item.id}`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      {open && (
        <>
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
            {label && <p className="mt-1 text-sm font-semibold text-violet">{label}</p>}
            <p className="mt-2 text-ink-soft">
              FLIXZA is a discovery interface. Video playback is deliberately not part of this build, so there is nothing to stream yet.
            </p>
            <div className="mt-6 flex justify-end">
              <button type="button" className="btn btn-glass btn-sm" onClick={() => ref.current?.close()}>
                Got it
              </button>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
