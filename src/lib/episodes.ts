import { CATALOG_DATE, episodeTitle, isUpcoming, type Title } from "./catalog";
import { castOf } from "./people";
import { hashString } from "./utils";

/* ───────────────────────── Dates ───────────────────────── */

const DAY = 86_400_000;

export function addDays(iso: string, days: number): string {
  return new Date(Date.parse(iso + "T00:00:00Z") + days * DAY).toISOString().slice(0, 10);
}

export function daysBetween(fromIso: string, toIso: string): number {
  return Math.round((Date.parse(toIso + "T00:00:00Z") - Date.parse(fromIso + "T00:00:00Z")) / DAY);
}

/** Days from the demo "today" until `iso` (negative when in the past). */
export const daysUntil = (iso: string): number => daysBetween(CATALOG_DATE, iso);

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const weekday = (iso: string): string => WEEKDAYS[new Date(Date.parse(iso + "T00:00:00Z")).getUTCDay()];

export function shortDate(iso: string): string {
  const [, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}`;
}

/* ───────────────────────── Runtimes ───────────────────────── */

export function parseMinutes(runtime: string): number {
  const h = runtime.match(/(\d+)\s*h/);
  const m = runtime.match(/(\d+)\s*m/);
  return (h ? Number(h[1]) * 60 : 0) + (m ? Number(m[1]) : 0);
}

export function formatMinutes(total: number): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

/* ───────────────────────── Seasons and episodes ───────────────────────── */

export interface EpisodeInfo {
  number: number;
  title: string;
  description: string;
  runtime: string;
  airDate: string;
  aired: boolean;
  finale: boolean;
}

export interface SeasonInfo {
  number: number;
  episodes: number;
  start: string;
  end: string;
  year: number;
  /** Episodes that have already aired on the demo date. */
  aired: number;
  /** True once the first episode has aired. */
  available: boolean;
  blurb: string;
}

export const seasonCount = (t: Pick<Title, "seasons">): number => t.seasons?.length ?? 0;

/** Seasons start 52 weeks apart; episodes air weekly. */
export function seasonInfo(t: Title, season: number): SeasonInfo {
  const episodes = t.seasons?.[season - 1] ?? 0;
  const start = addDays(t.released, (season - 1) * 364);
  const end = addDays(start, Math.max(episodes - 1, 0) * 7);
  const aired = Math.max(0, Math.min(episodes, Math.floor(daysBetween(start, CATALOG_DATE) / 7) + 1));
  const lead = castOf(t)[0]?.name.split(" ")[0] ?? "the cast";
  const documentary = t.genres.includes("documentary");
  const blurb = documentary
    ? `${episodes} films${season > 1 ? ", returning to the field for a new chapter" : ", opening a new window on the world"}.`
    : season === 1
      ? `Where it begins: ${episodes} episodes introducing ${lead} and the world around them.`
      : `${lead} returns for ${episodes} episodes as the stakes rise.`;
  return { number: season, episodes, start, end, year: Number(start.slice(0, 4)), aired, available: aired > 0, blurb };
}

const T_DEFAULT = [
  "{lead} follows a lead on the {noun} that nobody else will take seriously. When the truth surfaces, it costs {other} more than expected.",
  "A quiet morning turns tense as {lead} and {other} disagree about what to do with the {noun}. Old loyalties are tested.",
  "{other} arrives with news about the {noun} and {lead} has to decide who to trust before the night is over.",
  "Past and present collide when the {noun} resurfaces. {lead} is forced to face a choice made long ago.",
  "With time running out, {lead} and {other} race to secure the {noun}. Not everyone will come out unchanged.",
  "A new ally offers help with the {noun}, but {lead} suspects there is a price to pay.",
];
const T_LIGHT = [
  "{lead} has a brilliant plan for the {noun}. {other} has several concerns and a very different idea.",
  "What starts as a small favour about the {noun} spirals into the messiest day yet for {lead} and {other}.",
  "{other} swears the {noun} is under control. {lead} knows better and says so, loudly.",
  "A surprise visitor turns the {noun} upside down and everyone has to improvise.",
];
const T_DOC = [
  "The crew documents the {noun}, meeting the people who live and work beside it every day.",
  "An unhurried look at the {noun} and what it reveals about the landscape around it.",
  "Specialists share what they have learned about the {noun} and what they still cannot explain.",
  "Months of patient work come together around the {noun} in a quietly spectacular hour.",
];
const T_FINALE = [
  "In the finale, everything comes to a head around the {noun}. {lead} and {other} make the choice that defines what comes next.",
  "The season closes with the {noun}. Secrets are spoken aloud and nothing is quite the same afterwards.",
];

function fill(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? "");
}

/** Deterministic placeholder synopsis (demo content). */
export function episodeInfo(t: Title, season: number, episode: number): EpisodeInfo {
  const info = seasonInfo(t, season);
  const title = episodeTitle(t.slug, season, episode);
  const h = hashString(`${t.slug}:${season}:${episode}`);
  const cast = castOf(t).filter((c) => !["Narrator", "Featured"].includes(c.role));
  const lead = cast[0]?.name.split(" ")[0] ?? "The team";
  const other = cast[1]?.name.split(" ")[0] ?? lead;
  const noun = title.split(" ").slice(-1)[0].toLowerCase();
  const finale = episode === info.episodes && info.episodes > 3;
  const light = t.genres.includes("comedy") || t.genres.includes("family") || t.genres.includes("slice-of-life");
  const pool = finale && !t.genres.includes("documentary") ? T_FINALE : t.genres.includes("documentary") ? T_DOC : light ? T_LIGHT : T_DEFAULT;
  const airDate = addDays(info.start, (episode - 1) * 7);
  const base = parseMinutes(t.runtime);
  return {
    number: episode,
    title,
    description: fill(pool[h % pool.length], { lead, other, noun }),
    runtime: formatMinutes(Math.max(10, base + ((h >>> 5) % 5) - 2 + (finale ? 6 : 0))),
    airDate,
    aired: airDate <= CATALOG_DATE,
    finale,
  };
}

export function seasonEpisodes(t: Title, season: number): EpisodeInfo[] {
  return Array.from({ length: t.seasons?.[season - 1] ?? 0 }, (_, i) => episodeInfo(t, season, i + 1));
}

/** The season to open by default: the newest one that has started. */
export function defaultSeason(t: Title): number {
  const n = seasonCount(t);
  for (let s = n; s >= 1; s--) if (seasonInfo(t, s).available) return s;
  return 1;
}

export interface UpNext {
  season: number;
  episode: EpisodeInfo;
  /** "start" = nothing watched yet, "continue" = resume, "caught-up" = all aired episodes watched. */
  mode: "start" | "continue" | "caught-up";
}

/** First aired, unwatched episode in order. */
export function upNext(t: Title, isWatched: (season: number, episode: number) => boolean): UpNext | null {
  if (isUpcoming(t) || !seasonCount(t)) return null;
  let any = false;
  let first: UpNext | null = null;
  for (let s = 1; s <= seasonCount(t); s++) {
    for (const ep of seasonEpisodes(t, s)) {
      if (!ep.aired) continue;
      if (isWatched(s, ep.number)) any = true;
      else if (!first) first = { season: s, episode: ep, mode: "start" };
    }
  }
  if (!first) {
    const s = defaultSeason(t);
    const aired = seasonEpisodes(t, s).filter((e) => e.aired);
    const last = aired[aired.length - 1];
    return last ? { season: s, episode: last, mode: "caught-up" } : null;
  }
  return { ...first, mode: any ? "continue" : "start" };
}

/** The next episode that has not aired yet, if the series is still releasing. */
export function nextAiring(t: Title): { season: number; episode: EpisodeInfo } | null {
  if (isUpcoming(t)) return null;
  for (let s = 1; s <= seasonCount(t); s++) {
    for (const ep of seasonEpisodes(t, s)) if (!ep.aired && ep.airDate > CATALOG_DATE) return { season: s, episode: ep };
  }
  return null;
}
