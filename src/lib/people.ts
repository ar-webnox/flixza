import type { Title } from "./catalog";
import { hashString } from "./utils";

export interface CastMember {
  name: string;
  role: string;
  href: string;
}

export interface CrewMember {
  role: string;
  name: string;
  href: string;
}

/** Cast and crew names open a search for that person, so every credit leads somewhere real. */
export const personHref = (name: string): string => `/search?q=${encodeURIComponent(name)}`;

const FIRST = ["Aurelio", "Briony", "Caspian", "Delphine", "Evander", "Fenella", "Gideon", "Hesper", "Ignatius", "Jovita", "Kestrel", "Lysander", "Marisol", "Nerys", "Orsino", "Perpetua", "Quillon", "Rosalind", "Soren", "Thessaly", "Ulrich", "Verity", "Wystan", "Yorick", "Anselm", "Beatrix", "Corvin", "Dahlia", "Emeric", "Philippa", "Gareth", "Hollis", "Isadora", "Jasper", "Kalinda", "Leopold", "Mirabel", "Nathaniel", "Odalys", "Percival"];
const LAST = ["Ashgrove", "Brightwater", "Calloway", "Dunmore", "Easterling", "Fairweather", "Grimaldi", "Hargreave", "Jessamine", "Kingsley", "Lockhart", "Montclair", "Northcott", "Oakhurst", "Pemberton", "Quenby", "Ravenscroft", "Thackeray", "Underhill", "Valmont", "Whitlock", "Yarrow", "Zeller", "Aldersgate", "Bellweather", "Cresswell", "Dovedale", "Eversleigh", "Fontaine", "Holloway", "Ironside", "Jarrow", "Kettering", "Lavender", "Merriweather", "Nightingale", "Osgood", "Penhallow", "Rosewood", "Stanhope"];

/** Deterministic placeholder name for a crew role (demo content, not real people). */
function crewName(slug: string, role: string, avoid: string[]): string {
  for (let i = 0; i < 6; i++) {
    const h = hashString(`${slug}:${role}:${i}`);
    const name = `${FIRST[h % FIRST.length]} ${LAST[(h >>> 8) % LAST.length]}`;
    if (!avoid.includes(name)) return name;
  }
  return `${FIRST[0]} ${LAST[0]}`;
}

const PREFIX = /^(Narrated by|Featuring)\s+/;

/** Cast with a role label. Documentary credits keep their "Narrated by" / "Featuring" meaning. */
export function castOf(t: Pick<Title, "cast" | "kind">): CastMember[] {
  return t.cast.map((raw, i) => {
    const m = raw.match(PREFIX);
    const name = raw.replace(PREFIX, "");
    const role = m ? (m[1] === "Narrated by" ? "Narrator" : "Featured") : i === 0 ? (t.kind === "anime" ? "Lead voice" : "Lead") : i === 1 ? (t.kind === "anime" ? "Co-lead voice" : "Co-lead") : t.kind === "anime" ? "Voice" : "Supporting";
    return { name, role, href: personHref(name) };
  });
}

const CREATOR = /^(Director|Created by|Original story by):?\s*/;

/** Key crew. The first credit is the real catalogue creator; the rest are generated placeholders. */
export function crewOf(t: Pick<Title, "slug" | "kind" | "creator" | "cast">): CrewMember[] {
  const lead = t.creator.replace(CREATOR, "");
  const used = [lead, ...t.cast];
  const roles =
    t.kind === "movie"
      ? ["Writer", "Producer", "Composer", "Cinematography"]
      : t.kind === "series"
        ? ["Executive producer", "Head writer", "Composer", "Lead director"]
        : ["Director", "Series composition", "Music", "Character design"];
  const first = t.kind === "movie" ? "Director" : t.kind === "series" ? "Creator" : "Original story";
  const out: CrewMember[] = [{ role: first, name: lead, href: personHref(lead) }];
  for (const role of roles) {
    const name = crewName(t.slug, role, used);
    used.push(name);
    out.push({ role, name, href: personHref(name) });
  }
  return out;
}
