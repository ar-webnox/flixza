/**
 * Trailer metadata and safe embed URLs.
 *
 * FLIXZA never hosts or downloads video. A title only shows "Watch trailer" when it carries
 * `trailer` metadata and playback happens inside the rights holder's official embed player
 * (YouTube privacy-enhanced mode or Vimeo with Do Not Track), after the viewer opts in.
 * Whoever supplies the data is responsible for confirming the video is licensed for embedding.
 */

export type TrailerProvider = "youtube" | "vimeo";

export interface Trailer {
  provider: TrailerProvider;
  /** Provider video id (YouTube: 11-char id, Vimeo: numeric id). */
  id: string;
  /** Rights holder or channel, shown under the player. */
  credit?: string;
}

export const PROVIDER_LABEL: Record<TrailerProvider, string> = { youtube: "YouTube", vimeo: "Vimeo" };

const YOUTUBE_ID = /^[A-Za-z0-9_-]{6,20}$/;
const VIMEO_ID = /^\d{5,12}$/;

export function isValidTrailer(t: Trailer | undefined | null): t is Trailer {
  if (!t) return false;
  if (t.provider === "youtube") return YOUTUBE_ID.test(t.id);
  if (t.provider === "vimeo") return VIMEO_ID.test(t.id);
  return false;
}

/** Official embed URL or null when the metadata is not valid. Ids are validated, never interpolated blindly. */
export function trailerEmbedUrl(t: Trailer | undefined | null): string | null {
  if (!isValidTrailer(t)) return null;
  if (t.provider === "youtube") {
    return `https://www.youtube-nocookie.com/embed/${t.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
  }
  return `https://player.vimeo.com/video/${t.id}?autoplay=1&dnt=1`;
}
