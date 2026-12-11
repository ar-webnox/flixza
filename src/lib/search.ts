import { CATALOG, GENRES, genreName, kindLabel, type Genre, type Kind, type Title } from "./catalog";
import { castOf, crewOf } from "./people";

/* ───────────────────────── Normalisation ───────────────────────── */

/** Lowercase, strip accents, turn punctuation and hyphens into spaces. */
export function normalize(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const wordsOf = (s: string): string[] => normalize(s).split(" ").filter(Boolean);

const KIND_WORDS: Record<Kind, string[]> = {
  movie: ["movie", "movies", "film", "films"],
  series: ["series", "show", "shows", "tv", "television"],
  anime: ["anime", "animation", "animated"],
};

/** Optimal-string-alignment distance (insert, delete, substitute, transpose), using three rolling rows. */
export function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  const al = a.length;
  const bl = b.length;
  if (!al) return bl;
  if (!bl) return al;
  let prev2 = new Array<number>(bl + 1).fill(0);
  let prev = Array.from({ length: bl + 1 }, (_, j) => j);
  let cur = new Array<number>(bl + 1).fill(0);
  for (let i = 1; i <= al; i++) {
    cur[0] = i;
    for (let j = 1; j <= bl; j++) {
      const cost = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1;
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a.charCodeAt(i - 1) === b.charCodeAt(j - 2) && a.charCodeAt(i - 2) === b.charCodeAt(j - 1)) v = Math.min(v, prev2[j - 2] + 1);
      cur[j] = v;
    }
    [prev2, prev, cur] = [prev, cur, prev2];
  }
  return prev[bl];
}

const maxTypos = (w: string): number => (w.length >= 8 ? 2 : w.length >= 4 ? 1 : 0);

/* ───────────────────────── Index ───────────────────────── */

interface PersonRef {
  name: string;
  norm: string;
  words: string[];
  label: string;
}
interface Tag {
  word: string;
  text: string;
}
interface Entry {
  t: Title;
  name: string;
  nameWords: string[];
  people: PersonRef[];
  tags: Tag[];
  textWords: string[];
  year: string;
}
interface PersonIndex {
  name: string;
  norm: string;
  words: string[];
  count: number;
}

let index: { entries: Entry[]; people: PersonIndex[]; vocab: Set<string> } | null = null;

function build() {
  const peopleMap = new Map<string, PersonIndex>();
  const vocab = new Set<string>();
  const entries: Entry[] = CATALOG.map((t) => {
    const people: PersonRef[] = [
      ...castOf(t).map((c) => ({ name: c.name, label: "Cast" })),
      ...crewOf(t).map((c) => ({ name: c.name, label: c.role })),
      ...(t.studio ? [{ name: t.studio, label: "Studio" }] : []),
    ].map((p) => ({ ...p, norm: normalize(p.name), words: wordsOf(p.name) }));

    const seen = new Set<string>();
    for (const p of people) {
      if (p.label === "Studio" || seen.has(p.norm)) continue;
      seen.add(p.norm);
      const cur = peopleMap.get(p.norm);
      if (cur) cur.count++;
      else peopleMap.set(p.norm, { name: p.name, norm: p.norm, words: p.words, count: 1 });
    }

    const tags: Tag[] = [];
    for (const g of t.genres) {
      const gn = genreName(g);
      for (const w of wordsOf(gn)) tags.push({ word: w, text: `Genre: ${gn}` });
      tags.push({ word: normalize(gn).replace(/ /g, ""), text: `Genre: ${gn}` });
    }
    for (const w of KIND_WORDS[t.kind]) tags.push({ word: w, text: kindLabel(t.kind) });

    const nameWords = wordsOf(t.title);
    nameWords.forEach((w) => vocab.add(w));
    people.forEach((p) => p.words.forEach((w) => vocab.add(w)));
    tags.forEach((g) => vocab.add(g.word));

    return {
      t,
      name: normalize(t.title),
      nameWords,
      people,
      tags,
      textWords: wordsOf(`${t.tagline} ${t.synopsis}`),
      year: String(t.year),
    };
  });
  return { entries, people: [...peopleMap.values()], vocab };
}

const getIndex = () => (index ??= build());

/* ───────────────────────── Search ───────────────────────── */

export interface SearchResult {
  t: Title;
  score: number;
  /** Why it matched when the title itself did not (e.g. "Cast: Tamsin Rhodes"). */
  reasons: string[];
  /** True when at least one word only matched after allowing a typo. */
  fuzzy: boolean;
}

function scoreEntry(e: Entry, tokens: string[], qn: string): SearchResult | null {
  let score = 0;
  let fuzzy = false;
  const reasons: string[] = [];
  const addReason = (r: string) => {
    if (!reasons.includes(r)) reasons.push(r);
  };

  for (const w of tokens) {
    let best = 0;
    let reason: string | undefined;
    let fz = false;

    if (/^\d{4}$/.test(w) && e.year === w) {
      best = 10;
      reason = `Released ${w}`;
    }
    if (e.nameWords.includes(w)) {
      best = Math.max(best, 20);
      if (best === 20) reason = undefined;
    } else if (w.length >= 2 && e.nameWords.some((x) => x.startsWith(w))) {
      if (14 > best) {
        best = 14;
        reason = undefined;
      }
    } else if (w.length >= 3 && e.name.includes(w) && 8 > best) {
      best = 8;
      reason = undefined;
    }
    for (const p of e.people) {
      const exact = p.words.includes(w);
      const pre = w.length >= 2 && p.words.some((x) => x.startsWith(w));
      const c = exact ? 12 : pre ? 9 : 0;
      if (c > best) {
        best = c;
        reason = `${p.label}: ${p.name}`;
      }
    }
    if (w.length >= 2) {
      for (const g of e.tags) {
        // Two-letter words ("fi", "tv") must match exactly; longer ones may be prefixes.
        if ((g.word === w || (w.length >= 3 && g.word.startsWith(w))) && 9 > best) {
          best = 9;
          reason = g.text;
        }
      }
    }
    if (best < 3 && w.length >= 3 && e.textWords.includes(w)) best = Math.max(best, 3);
    else if (best < 2 && w.length >= 4 && e.textWords.some((x) => x.startsWith(w))) best = Math.max(best, 2);

    if (best === 0 && w.length >= 4) {
      const max = maxTypos(w);
      const near = (x: string) => Math.abs(x.length - w.length) <= max && editDistance(w, x) <= max;
      if (e.nameWords.some(near)) {
        best = 5;
        fz = true;
      } else {
        const p = e.people.find((p) => p.words.some(near));
        if (p) {
          best = 5;
          fz = true;
          reason = `${p.label}: ${p.name}`;
        } else {
          const g = e.tags.find((g) => near(g.word));
          if (g) {
            best = 5;
            fz = true;
            reason = g.text;
          }
        }
      }
    }

    if (best === 0) return null;
    score += best;
    if (fz) fuzzy = true;
    if (reason) addReason(reason);
  }

  if (e.name === qn) score += 100;
  else if (e.name.startsWith(qn)) score += 60;
  else if (e.name.includes(qn)) score += 40;
  const exactPerson = e.people.find((p) => p.norm === qn);
  if (exactPerson) {
    score += 30;
    addReason(`${exactPerson.label}: ${exactPerson.name}`);
  }
  return { t: e.t, score, reasons: reasons.slice(0, 2), fuzzy };
}

/**
 * Ranked search across titles, cast, crew, studios, genres, formats, years and synopsis text.
 * Every word must match (prefixes count; small typos are forgiven on longer words).
 */
const CACHE_MAX = 60;
const cache = new Map<string, SearchResult[]>();

export function search(query: string): SearchResult[] {
  const qn = normalize(query);
  if (!qn) return [];
  const hit = cache.get(qn);
  if (hit) return hit;
  const tokens = qn.split(" ");
  const out = getIndex()
    .entries.map((e) => scoreEntry(e, tokens, qn))
    .filter((r): r is SearchResult => r !== null)
    .sort((a, b) => b.score - a.score || b.t.popularity - a.t.popularity);
  if (cache.size >= CACHE_MAX) cache.delete(cache.keys().next().value as string);
  cache.set(qn, out);
  return out;
}

/** Titles only, in ranked order. */
export const searchTitles = (query: string): Title[] => search(query).map((r) => r.t);

/* ───────────────────────── Suggestions ───────────────────────── */

export interface PersonHit {
  name: string;
  count: number;
  href: string;
}

export interface Suggestions {
  titles: SearchResult[];
  people: PersonHit[];
  genres: Genre[];
  /** A corrected query when the typed one found nothing or only typo matches. */
  didYouMean: string | null;
}

/** Nearest known word for each typed word; null when nothing improves the query. */
export function correctQuery(query: string): string | null {
  const qn = normalize(query);
  if (qn.length < 3) return null;
  const { vocab, entries } = getIndex();
  const fixed = qn.split(" ").map((t) => {
    if (t.length < 3) return t;
    for (const v of vocab) if (v.startsWith(t)) return t;
    const max = maxTypos(t) || 1;
    let best = t;
    let bestD = max + 1;
    for (const v of vocab) {
      if (Math.abs(v.length - t.length) > max) continue;
      const d = editDistance(t, v);
      if (d < bestD) {
        bestD = d;
        best = v;
      }
    }
    return bestD <= max ? best : t;
  });
  const out = fixed.join(" ");
  if (out === qn || !search(out).length) return null;
  // Prefer a real title's casing when the correction is exactly a title.
  const exact = entries.find((e) => e.name === out);
  return exact ? exact.t.title : out;
}

export function suggest(query: string, limits = { titles: 5, people: 3, genres: 3 }): Suggestions {
  const qn = normalize(query);
  if (!qn) return { titles: [], people: [], genres: [], didYouMean: null };
  const tokens = qn.split(" ");
  const titles = search(query);

  const people: Array<PersonHit & { rank: number }> = [];
  if (qn.length >= 2) {
    for (const p of getIndex().people) {
      const hit = tokens.every((tk) => p.words.some((w) => w === tk || (tk.length >= 2 && w.startsWith(tk))));
      if (!hit) continue;
      const rank = p.norm === qn ? 3 : p.norm.startsWith(qn) ? 2 : 1;
      people.push({ name: p.name, count: p.count, href: `/search?q=${encodeURIComponent(p.name)}`, rank });
    }
    people.sort((a, b) => b.rank - a.rank || b.count - a.count || a.name.localeCompare(b.name));
  }

  const genres = qn.length >= 2 ? GENRES.filter((g) => wordsOf(g.name).some((w) => w.startsWith(qn)) || normalize(g.name).replace(/ /g, "").startsWith(qn.replace(/ /g, ""))) : [];

  const weak = titles.length === 0 || titles[0].fuzzy;
  return {
    titles: titles.slice(0, limits.titles),
    people: people.slice(0, limits.people).map(({ rank: _rank, ...p }) => p),
    genres: genres.slice(0, limits.genres),
    didYouMean: weak ? correctQuery(query) : null,
  };
}

/** Distinct people that match the query (used for the "People" strip on the search page). */
export function matchingPeople(query: string, limit = 4): PersonHit[] {
  return suggest(query, { titles: 0, people: limit, genres: 0 }).people;
}

/* ───────────────────────── Highlighting ───────────────────────── */

export interface HighlightPart {
  text: string;
  hit: boolean;
}

/** Split `text` into parts, flagging the ranges that match any query word (case-insensitive). */
export function highlightParts(text: string, query: string): HighlightPart[] {
  const tokens = normalize(query).split(" ").filter((t) => t.length >= 1);
  if (!tokens.length) return [{ text, hit: false }];
  const lower = text.toLowerCase();
  const marks = new Array<boolean>(text.length).fill(false);
  for (const tk of tokens) {
    let from = 0;
    for (;;) {
      const i = lower.indexOf(tk, from);
      if (i === -1) break;
      const atWordStart = i === 0 || /[^a-z0-9]/.test(lower[i - 1]);
      if (atWordStart || tk.length >= 3) for (let k = i; k < i + tk.length; k++) marks[k] = true;
      from = i + tk.length;
    }
  }
  const parts: HighlightPart[] = [];
  for (let i = 0; i < text.length; i++) {
    const last = parts[parts.length - 1];
    if (last && last.hit === marks[i]) last.text += text[i];
    else parts.push({ text: text[i], hit: marks[i] });
  }
  return parts;
}

/** Four fixed, evergreen ideas shown before the viewer has typed anything. */
export function trendingSearches(limit = 6): string[] {
  return [...CATALOG]
    .filter((t) => t.released <= "2026-12-05")
    .sort((a, b) => b.trend - a.trend)
    .slice(0, limit)
    .map((t) => t.title);
}
