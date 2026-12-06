import { CATALOG, isUpcoming, type Title } from "./catalog";
import { castOf } from "./people";

const byPopular = (a: Title, b: Title) => b.popularity - a.popularity;

/**
 * Similar titles: the same kind of experience. Shared genres matter most, then same format,
 * studio or creator, then release-year proximity.
 */
export function similarTitles(t: Title, limit = 12): Title[] {
  const creator = t.creator.replace(/^(Director|Created by|Original story by):?\s*/, "");
  return CATALOG.filter((o) => o.id !== t.id)
    .map((o) => {
      const shared = o.genres.filter((g) => t.genres.includes(g)).length;
      let s = shared * 3;
      if (o.kind === t.kind) s += 2;
      if (t.studio && o.studio === t.studio) s += 2;
      if (o.creator.includes(creator)) s += 2;
      s += Math.max(0, 1 - Math.abs(o.year - t.year) / 3);
      return { o, s: shared > 0 ? s : 0 };
    })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || byPopular(a.o, b.o))
    .slice(0, limit)
    .map((x) => x.o);
}

/** Titles that share at least one cast member (exact name match), most overlap first. */
export function sameCast(t: Title, limit = 12): Title[] {
  const names = new Set(castOf(t).map((c) => c.name));
  return CATALOG.filter((o) => o.id !== t.id)
    .map((o) => ({ o, n: castOf(o).filter((c) => names.has(c.name)).length }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n || byPopular(a.o, b.o))
    .slice(0, limit)
    .map((x) => x.o);
}

/**
 * Recommendations: broader than "similar". Favours well-rated, popular titles in adjacent genres,
 * across formats and skips anything already shown in `exclude`.
 */
export function recommendedTitles(t: Title, exclude: Title[] = [], limit = 12): Title[] {
  const skip = new Set([t.id, ...exclude.map((e) => e.id)]);
  return CATALOG.filter((o) => !skip.has(o.id))
    .map((o) => {
      const shared = o.genres.filter((g) => t.genres.includes(g)).length;
      const adjacent = shared > 0 ? 1 : 0;
      const cross = o.kind !== t.kind ? 0.5 : 0;
      const s = adjacent * 4 + shared * 1.5 + cross + o.score / 2 + o.popularity / 400 - (isUpcoming(o) ? 3 : 0);
      return { o, s };
    })
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((x) => x.o);
}
