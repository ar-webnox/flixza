"use client";

import { useRef, useState } from "react";
import type { Title } from "@/lib/catalog";
import { PROVIDER_LABEL, trailerEmbedUrl, type Trailer } from "@/lib/trailers";
import { Artwork } from "@/components/ui/Artwork";
import { Icon } from "@/components/ui/Icon";
import { useDialogOpen } from "@/components/ui/useDialogOpen";

interface Props {
  open: boolean;
  onClose: () => void;
  item: Title;
  trailer: Trailer;
}

/**
 * Plays an official, licensed trailer inside the provider's own embed player.
 * Nothing from the provider loads until the viewer clicks "Load trailer".
 */
export function TrailerDialog({ open, onClose, item, trailer }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState(false);
  useDialogOpen(ref, open);
  const url = trailerEmbedUrl(trailer);
  const provider = PROVIDER_LABEL[trailer.provider];

  return (
    <dialog
      ref={ref}
      className="flx-dialog flx-dialog-wide"
      aria-label={`Trailer for ${item.title}`}
      onClose={() => {
        setLoaded(false);
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      {open && url && (
        <>
          <div className="relative aspect-video bg-black">
            {loaded ? (
              <iframe
                src={url}
                title={`${item.title} trailer`}
                className="absolute inset-0 size-full"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
              />
            ) : (
              <>
                <Artwork item={item} variant="backdrop" className="absolute inset-0 size-full" />
                <div className="absolute inset-0 bg-black/60" />
                <div className="absolute inset-0 grid place-items-center p-6 text-center text-white">
                  <div className="max-w-md">
                    <span className="mx-auto mb-3 grid size-11 place-items-center rounded-full bg-white/15 backdrop-blur"><Icon name="shield" size={20} /></span>
                    <p className="font-display text-xl font-extrabold">Watch the official trailer</p>
                    <p className="mt-2 text-sm text-white/80">
                      This loads the {provider} player. {provider} may set cookies and collect data under its own policy. Nothing loads until you continue.
                    </p>
                    <button type="button" className="btn btn-primary mt-5" onClick={() => setLoaded(true)}>
                      <Icon name="play" size={18} />
                      Load trailer
                    </button>
                  </div>
                </div>
              </>
            )}
            <button
              type="button"
              aria-label="Close trailer"
              onClick={() => ref.current?.close()}
              className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/75"
            >
              <Icon name="x" size={18} />
            </button>
          </div>
          <p className="border-t border-line px-5 py-3 text-xs text-ink-mute">
            Official trailer via {provider}{trailer.credit ? ` · ${trailer.credit}` : ""}. FLIXZA does not host or download video.
          </p>
        </>
      )}
    </dialog>
  );
}
