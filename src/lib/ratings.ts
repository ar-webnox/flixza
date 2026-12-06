import { hashString } from "./utils";
import type { Title } from "./catalog";

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

/** Demo audience and critic percentages derived from the title score (not real review data). */
export function demoScores(t: Pick<Title, "slug" | "score">): { audience: number; critics: number } | null {
  if (t.score <= 0) return null;
  const h = hashString(t.slug);
  const base = Math.round(t.score * 10);
  return { audience: clamp(base + (h % 7) - 2, 40, 99), critics: clamp(base + ((h >>> 3) % 9) - 5, 40, 99) };
}
