import { hashString } from "./utils";

export type Kind = "movie" | "series" | "anime";
export type Motif = "orbit" | "city" | "peaks" | "wave" | "eclipse" | "grid" | "bloom" | "blade";
export type GenreSlug =
  | "action" | "sci-fi" | "drama" | "thriller" | "fantasy"
  | "comedy" | "romance" | "mystery" | "adventure" | "horror";

export interface Genre {
  slug: GenreSlug;
  name: string;
  blurb: string;
  colors: [string, string];
}

export interface Title {
  id: string;
  slug: string;
  kind: Kind;
  title: string;
  year: number;
  maturity: string;
  score: number;
  /** Movies: total runtime. Series/anime: typical episode runtime. */
  runtime: string;
  /** Series/anime only: number of episodes in each season. */
  seasons?: number[];
  genres: GenreSlug[];
  tagline: string;
  synopsis: string;
  creator: string;
  studio?: string;
  cast: string[];
  palette: [string, string, string];
  motif: Motif;
  featured?: boolean;
}

export const GENRES: Genre[] = [
  { slug: "action", name: "Action", blurb: "Kinetic, loud, built for the big screen.", colors: ["#ff5a36", "#d9248f"] },
  { slug: "sci-fi", name: "Sci-Fi", blurb: "Futures worth being afraid of and worth visiting.", colors: ["#4f46ff", "#22d3ee"] },
  { slug: "drama", name: "Drama", blurb: "Human stories told with real weight.", colors: ["#7c4dff", "#e0629a"] },
  { slug: "thriller", name: "Thriller", blurb: "Tight, tense, impossible to pause.", colors: ["#6d28d9", "#be185d"] },
  { slug: "fantasy", name: "Fantasy", blurb: "Other worlds, old magic, new myths.", colors: ["#8b5cff", "#f0abfc"] },
  { slug: "comedy", name: "Comedy", blurb: "Smart, warm and genuinely funny.", colors: ["#f59e0b", "#ec4899"] },
  { slug: "romance", name: "Romance", blurb: "Slow burns and sudden sparks.", colors: ["#ec4899", "#fb923c"] },
  { slug: "mystery", name: "Mystery", blurb: "Clues, red herrings and quiet dread.", colors: ["#3b5bdb", "#8b5cff"] },
  { slug: "adventure", name: "Adventure", blurb: "Horizons that keep moving.", colors: ["#10b981", "#22d3ee"] },
  { slug: "horror", name: "Horror", blurb: "Lights off. Volume up.", colors: ["#1f8f78", "#7a1fd1"] },
];

const ITEMS: Title[] = [
  // ───────────── Movies ─────────────
  {
    id: "m1", slug: "neon-meridian", kind: "movie", title: "Neon Meridian", year: 2026, maturity: "PG-13", score: 8.7,
    runtime: "2h 18m", genres: ["sci-fi", "thriller", "action"], featured: true,
    tagline: "The city never sleeps. It listens.",
    synopsis: "In a rain-soaked megacity where every light is a sensor, courier Ilya Voss discovers a ninety-second recording that was never meant to exist. With the grid closing in, she has one night to cross the Meridian the dead zone at the centre of the city and decide who deserves to remember what happened.",
    creator: "Director: Anselm Okoro", cast: ["Tamsin Rhodes", "Kofi Marlowe", "Elena Brandt", "Jun Hartigan"],
    palette: ["#10062b", "#7c4dff", "#ff4fd8"], motif: "city",
  },
  {
    id: "m2", slug: "the-last-lighthouse-keeper", kind: "movie", title: "The Last Lighthouse Keeper", year: 2025, maturity: "PG-13", score: 8.2,
    runtime: "1h 54m", genres: ["drama", "mystery"],
    tagline: "Some lights are kept for the ones who never return.",
    synopsis: "When automation finally replaces the last manned lighthouse on a storm-battered coast, veteran keeper Oswin Hale refuses to leave. A young engineer sent to decommission the tower finds a logbook that suggests the beam has been answering something out at sea.",
    creator: "Director: Marit Solheim", cast: ["Gideon Ashworth", "Priya Nandakumar", "Lars Egeland"],
    palette: ["#06141f", "#1d6f8f", "#ffd9a0"], motif: "wave",
  },
  {
    id: "m3", slug: "afterglow-protocol", kind: "movie", title: "Afterglow Protocol", year: 2026, maturity: "PG-13", score: 7.9,
    runtime: "2h 06m", genres: ["sci-fi", "action"],
    tagline: "Ninety minutes to rewrite the last orbit.",
    synopsis: "A decommissioned relay satellite wakes up and begins issuing orders. Flight engineer Dara Quillen and a mutinous crew must dock with it before the signal reaches the ground and before it finishes explaining why it was shut down.",
    creator: "Director: Rafael Duquesne", cast: ["Mireille Vance", "Taro Ishiguro", "Bram Castellan", "Odile Frey"],
    palette: ["#0a0a22", "#3b5bff", "#2ee6f7"], motif: "orbit",
  },
  {
    id: "m4", slug: "velvet-static", kind: "movie", title: "Velvet Static", year: 2024, maturity: "R", score: 7.8,
    runtime: "1h 59m", genres: ["thriller", "romance"],
    tagline: "Every broadcast has a secret admirer.",
    synopsis: "A late-night radio host falls for the anonymous caller who finishes her sentences. As the calls grow more intimate, the station's old archive begins to reveal that someone has been loving her voice for far longer than she knows.",
    creator: "Director: Celeste Marchetti", cast: ["Noor Abbasi", "Declan Pryor", "Wren Kowalski"],
    palette: ["#1c0620", "#c0289f", "#ff9ad9"], motif: "eclipse",
  },
  {
    id: "m5", slug: "saltwind", kind: "movie", title: "Saltwind", year: 2025, maturity: "PG", score: 8.0,
    runtime: "2h 11m", genres: ["adventure", "drama"],
    tagline: "A map, a sail and one honest crew.",
    synopsis: "Three siblings inherit a battered sloop and a half-burned chart. Their voyage across the Meridian Sea becomes a reckoning with the father who drew it, with sudden storms, rival salvagers and an island that is not on any other map.",
    creator: "Director: Ngozi Barrow", cast: ["Emeka Flint", "Saoirse Linden", "Tobias Reyes", "Ada Whitlock"],
    palette: ["#2a1205", "#e0702b", "#ffd27a"], motif: "wave",
  },
  {
    id: "m6", slug: "ember-crown", kind: "movie", title: "Ember Crown", year: 2026, maturity: "PG-13", score: 8.4,
    runtime: "2h 32m", genres: ["fantasy", "adventure", "action"], featured: true,
    tagline: "A kingdom of ash needs one more flame.",
    synopsis: "When the last dragon-forge goes cold, scullery apprentice Calla Wren pulls a still-glowing crown from the cinders. Hunted by the Ashen Court and guided by a disgraced knight, she must carry it to the mountain that made it or watch every fire in the realm go out.",
    creator: "Director: Hollis Verhoeven", cast: ["Isolde Mercer", "Cassian Drake", "Yara Tolliver", "Magnus Oyelaran"],
    palette: ["#1f0808", "#d9362b", "#ffb347"], motif: "bloom",
  },
  {
    id: "m7", slug: "midnight-arithmetic", kind: "movie", title: "Midnight Arithmetic", year: 2025, maturity: "PG-13", score: 7.6,
    runtime: "1h 48m", genres: ["mystery", "comedy"],
    tagline: "The numbers add up. The people don't.",
    synopsis: "A burned-out auditor and an overconfident intern are locked inside a regional bank over a long weekend, with a vault that keeps changing its balance. A warm, wickedly funny puzzle box about greed, friendship and spreadsheets.",
    creator: "Director: Benedikt Aarons", cast: ["Lottie Penhale", "Raj Venkataraman", "Colm Doherty"],
    palette: ["#0c0a26", "#6d3bf0", "#ffe45e"], motif: "grid",
  },
  {
    id: "m8", slug: "glass-orchard", kind: "movie", title: "Glass Orchard", year: 2024, maturity: "PG-13", score: 7.7,
    runtime: "1h 57m", genres: ["romance", "drama"],
    tagline: "Some things only bloom after the frost.",
    synopsis: "Two estranged botanists return to their family greenhouse to sell it. Over one slow autumn, the glass walls start to feel less like a prison and more like a promise and the one tree they never managed to grow finally starts to flower.",
    creator: "Director: Imogen Castellanos", cast: ["Soren Albrecht", "Marguerite Okafor", "Finn Delacroix"],
    palette: ["#1a0a1f", "#e0629a", "#b9f3e4"], motif: "bloom",
  },
  {
    id: "m9", slug: "hollow-frequency", kind: "movie", title: "Hollow Frequency", year: 2025, maturity: "R", score: 7.4,
    runtime: "1h 41m", genres: ["horror", "thriller"],
    tagline: "Don't answer the static.",
    synopsis: "A sound engineer hired to restore a decades-old field recording of a mountain choir begins to hear a thirteenth voice that was never part of the session. The more she cleans the tape, the clearer it gets.",
    creator: "Director: Ottoline Brandvold", cast: ["Hana Lindqvist", "Percival Nwosu", "Abel Rostova"],
    palette: ["#050b0b", "#1f8f78", "#c8fff0"], motif: "eclipse",
  },
  // ───────────── TV Series ─────────────
  {
    id: "s1", slug: "parallax-station", kind: "series", title: "Parallax Station", year: 2025, maturity: "TV-14", score: 8.8,
    runtime: "52m", seasons: [8, 10], genres: ["sci-fi", "drama", "mystery"], featured: true,
    tagline: "Eleven people. One station. Two versions of the truth.",
    synopsis: "Commander Rhea Okonkwo-Lund and her crew wake aboard a deep-space research station to find that the logs of the last year don't match anyone's memory. As a second, identical set of crew records appears, they must work out which of them is the original.",
    creator: "Created by Ines Calloway", cast: ["Vesper Adeyemi", "Callum Reyes-Hart", "Sunniva Aldous", "Theo Okonjo", "Maren Castile"],
    palette: ["#070b1f", "#5a3cff", "#3de8ff"], motif: "orbit",
  },
  {
    id: "s2", slug: "cinder-and-salt", kind: "series", title: "Cinder & Salt", year: 2024, maturity: "TV-MA", score: 8.5,
    runtime: "58m", seasons: [10], genres: ["drama", "thriller"],
    tagline: "A harbour town. A fire. A family that stopped telling the truth.",
    synopsis: "When a cannery fire kills three men, detective Mara Quill returns to the port she left behind. Every clue points back to the powerful Voronin family and to a secret her own father helped bury.",
    creator: "Created by Bastien Mirza", cast: ["Dolores Vantongeren", "Idris Calloway", "Petra Hollander", "Ewan Tsarouchis"],
    palette: ["#190a0a", "#c4452a", "#ffcf8a"], motif: "city",
  },
  {
    id: "s3", slug: "the-quiet-archive", kind: "series", title: "The Quiet Archive", year: 2026, maturity: "TV-14", score: 8.1,
    runtime: "45m", seasons: [8], genres: ["mystery", "drama"],
    tagline: "Everything is remembered. Not everything is safe.",
    synopsis: "Junior archivist Noa Eriksen takes a night job in a mountain vault that stores a nation's secrets. When a sealed box addressed to her arrives from fifty years ago, she begins to suspect the vault is not only keeping history it is editing it.",
    creator: "Created by Linnea Haugland", cast: ["Aurelia Dunmore", "Kasper Oyelowo", "Dimitri Vance"],
    palette: ["#0b1020", "#4a5fa8", "#e7d9ff"], motif: "peaks",
  },
  {
    id: "s4", slug: "wildfire-season", kind: "series", title: "Wildfire Season", year: 2025, maturity: "TV-14", score: 7.9,
    runtime: "50m", seasons: [10, 10], genres: ["action", "drama"],
    tagline: "Hold the line. Then hold each other.",
    synopsis: "A hotshot crew based in the dry hills above a growing city fights the longest burn season on record. Between evacuations, the crew's loyalties and their secrets are tested harder than any fire front.",
    creator: "Created by Rowan Pellegrini", cast: ["Jessamy Okoro", "Hugo Brandt", "Tilda Navarro", "Cyrus Abernathy"],
    palette: ["#1e0904", "#ff6a1f", "#ffd24d"], motif: "blade",
  },
  {
    id: "s5", slug: "moonlit-accord", kind: "series", title: "Moonlit Accord", year: 2026, maturity: "TV-14", score: 8.3,
    runtime: "55m", seasons: [8], genres: ["fantasy", "romance", "drama"],
    tagline: "A treaty sealed in starlight. A love that breaks it.",
    synopsis: "Two rival courts have kept peace for centuries through a single nightly ritual. When the heirs charged with performing it fall for each other, the accord that holds back an endless winter begins to crack.",
    creator: "Created by Odalys Verrett", cast: ["Seraphina Ng", "Lucan Aldridge", "Ximena Strand", "Bertrand Okeke"],
    palette: ["#0c0a2a", "#8b5cff", "#f4d9ff"], motif: "eclipse",
  },
  {
    id: "s6", slug: "dead-air", kind: "series", title: "Dead Air", year: 2025, maturity: "TV-MA", score: 7.8,
    runtime: "42m", seasons: [6], genres: ["horror", "thriller", "mystery"],
    tagline: "The next caller is already inside.",
    synopsis: "On the graveyard shift at a failing local station, host Dex Marrow starts taking calls from listeners who say they are standing outside his window. By the time he realises the calls are coming from the past, the town has stopped answering back.",
    creator: "Created by Greta Ballantyne", cast: ["Ansel Whitfield", "Rosalind Okpara", "Jory Castellano"],
    palette: ["#0a0a0a", "#7a1fd1", "#ff4fd8"], motif: "wave",
  },
  {
    id: "s7", slug: "orbit-street", kind: "series", title: "Orbit Street", year: 2024, maturity: "TV-PG", score: 8.0,
    runtime: "27m", seasons: [10, 10, 8], genres: ["comedy"],
    tagline: "Home is where the gravity is weird.",
    synopsis: "A warm, fast, deeply silly workplace comedy about the staff of the worst-rated shuttle depot in the solar system a place where the coffee is lethal, the paperwork is sentient and the friendships are the only thing that works.",
    creator: "Created by Fenwick Alamu", cast: ["Poppy Achterberg", "Mateus Oyelaran", "Dilys Harrow", "Kenzo Albright"],
    palette: ["#0b1230", "#2f7cff", "#ff7ad1"], motif: "grid",
  },
  {
    id: "s8", slug: "harbor-lights", kind: "series", title: "Harbor Lights", year: 2025, maturity: "TV-14", score: 7.7,
    runtime: "48m", seasons: [8, 8], genres: ["drama", "romance"],
    tagline: "Every window has a story. Every story has a tide.",
    synopsis: "A restaurateur, a ferry captain and a night-shift nurse share one apartment building and one slow, complicated summer. A tender ensemble drama about second chances at the edge of the sea.",
    creator: "Created by Thandiwe Rosenthal", cast: ["Amara Lindgren", "Felix Oyebanji", "Odette Marsh", "Joaquín Strand"],
    palette: ["#071a24", "#1aa6b7", "#ffd0a0"], motif: "city",
  },
  // ───────────── Anime ─────────────
  {
    id: "a1", slug: "skyforge-academy", kind: "anime", title: "Skyforge Academy", year: 2026, maturity: "TV-14", score: 8.9,
    runtime: "24m", seasons: [12, 12], genres: ["action", "fantasy", "adventure"], featured: true,
    studio: "Lumen Ink Studio",
    tagline: "Forge your wings. Fall upward.",
    synopsis: "On the floating campus of Skyforge, students shape living metal into wings and blades. Scholarship kid Haru Minase has no forge-spark at all until a fallen star chooses him as its anvil and the Academy's oldest secret wakes up.",
    creator: "Original story by Aoi Takamure", cast: ["Ren Aizawa", "Mio Kitazato", "Daichi Hoshino", "Sana Mikage"],
    palette: ["#0b0630", "#6a4dff", "#ff58c8"], motif: "blade",
  },
  {
    id: "a2", slug: "kitsune-circuit", kind: "anime", title: "Kitsune Circuit", year: 2025, maturity: "TV-14", score: 8.4,
    runtime: "24m", seasons: [12], genres: ["sci-fi", "fantasy", "mystery"],
    studio: "Northgate Animation",
    tagline: "Old spirits. New voltage.",
    synopsis: "In a neon Kyoto-like city, an ancient fox spirit is trapped inside the municipal power grid. Courier hacker Yuzu Hanabusa agrees to free it and discovers that the blackouts tearing across the city are the spirit's attempt to say goodbye.",
    creator: "Original story by Kaede Mitsuhara", cast: ["Rin Takahisa", "Tomo Hiyama", "Ayame Sorano"],
    palette: ["#14051f", "#d23fc0", "#2de2ff"], motif: "grid",
  },
  {
    id: "a3", slug: "tidebound", kind: "anime", title: "Tidebound", year: 2024, maturity: "TV-PG", score: 8.2,
    runtime: "24m", seasons: [13], genres: ["adventure", "fantasy"],
    studio: "Lumen Ink Studio",
    tagline: "The sea remembers every promise.",
    synopsis: "Marine cartographer Ione and her mismatched crew sail a world where the tides rewrite the coastline every night. Chasing a legendary current that is said to lead home, they discover that the ocean itself has been trying to speak to them.",
    creator: "Original story by Sora Namikawa", cast: ["Ione Maruyama", "Kai Ashida", "Nagisa Ono", "Teru Sakuma"],
    palette: ["#041527", "#1c7ee0", "#9ff3ff"], motif: "wave",
  },
  {
    id: "a4", slug: "starlit-ronin", kind: "anime", title: "Starlit Ronin", year: 2025, maturity: "TV-MA", score: 8.6,
    runtime: "25m", seasons: [12], genres: ["action", "drama"],
    studio: "Northgate Animation",
    tagline: "One blade. A thousand silent stars.",
    synopsis: "A masterless swordsman crosses a desert of fallen satellites carrying the last letter of his lord. Spare, lyrical and breathtakingly animated, it is a samurai tale reimagined under an impossible night sky.",
    creator: "Original story by Jun Kurosawa-Reyes", cast: ["Sho Katsuragi", "Hotaru Minami", "Genji Aoyagi"],
    palette: ["#0a0a1c", "#5560e8", "#ffe8a8"], motif: "eclipse",
  },
  {
    id: "a5", slug: "paper-lantern-club", kind: "anime", title: "Paper Lantern Club", year: 2024, maturity: "TV-PG", score: 7.9,
    runtime: "23m", seasons: [12], genres: ["comedy", "romance"],
    studio: "Hoshizora Pictures",
    tagline: "Light one for every little wish.",
    synopsis: "Five very different students are forced to revive their school's dying lantern-making club before the summer festival. A gentle, funny and quietly romantic slice-of-life about friendship, glue and glowing paper.",
    creator: "Original story by Mika Tachibana", cast: ["Nanami Oda", "Riku Shindo", "Hinata Aoki", "Kazuki Moriyama"],
    palette: ["#220a14", "#ff7a8a", "#ffe3a3"], motif: "bloom",
  },
  {
    id: "a6", slug: "crimson-orbit-zero", kind: "anime", title: "Crimson Orbit Zero", year: 2026, maturity: "TV-14", score: 8.3,
    runtime: "24m", seasons: [12], genres: ["sci-fi", "action"],
    studio: "Hoshizora Pictures",
    tagline: "Orbit is a promise. Zero is a warning.",
    synopsis: "Mecha pilot Aki Tsukishiro is the only survivor of a failed colony launch. When a crimson signal begins to pulse from the debris field, she must go back out to find the truth that the colonies buried.",
    creator: "Original story by Daigo Fujimura", cast: ["Aki Tsukishiro", "Ryo Kanzaki", "Mei Ishikura"],
    palette: ["#1a0508", "#e0243c", "#ff9a5a"], motif: "orbit",
  },
  {
    id: "a7", slug: "ghost-of-mirror-lake", kind: "anime", title: "Ghost of Mirror Lake", year: 2025, maturity: "TV-14", score: 8.0,
    runtime: "24m", seasons: [12], genres: ["mystery", "horror"],
    studio: "Northgate Animation",
    tagline: "The water knows your other face.",
    synopsis: "A transfer student arrives in a mountain village where the lake shows reflections that don't belong to anyone. As the reflections start to leave the water, she and a reluctant local boy must find out who they belonged to.",
    creator: "Original story by Reika Sumeragi", cast: ["Sakura Mizuno", "Haruto Ebina", "Chiyo Natsume"],
    palette: ["#061018", "#2f9fb0", "#d9fbff"], motif: "peaks",
  },
  {
    id: "a8", slug: "dragonwood-express", kind: "anime", title: "Dragonwood Express", year: 2024, maturity: "TV-PG", score: 7.8,
    runtime: "24m", seasons: [13], genres: ["adventure", "comedy"],
    studio: "Hoshizora Pictures",
    tagline: "All aboard. Mind the dragons.",
    synopsis: "A ramshackle steam train crosses the great forest delivering mail to places that officially do not exist. Conductor Tobi and his oddball passengers must keep the schedule and keep the forest's oldest guardians from eating the post.",
    creator: "Original story by Tsubasa Nakagawa", cast: ["Tobi Kagawa", "Yui Hasegawa", "Burui Ozaki", "Chika Morita"],
    palette: ["#0a1a10", "#2fb36a", "#ffe27a"], motif: "peaks",
  },
];

export const CATALOG: readonly Title[] = ITEMS;

const TRENDING = ["m1", "a1", "s1", "m6", "s2", "a4", "m3", "s5", "a2", "m2", "s3", "a6"];
const TOP10 = ["s1", "m1", "a1", "s2", "m6", "a4", "s5", "m3", "a2", "s3"];

const byId = new Map(CATALOG.map((t) => [t.id, t]));
function pick(ids: string[]): Title[] {
  return ids.map((id) => byId.get(id)).filter((t): t is Title => Boolean(t));
}

export const trending = (): Title[] => pick(TRENDING);
export const topTen = (): Title[] => pick(TOP10);
export const featured = (): Title[] => CATALOG.filter((t) => t.featured);
export const byKind = (k: Kind): Title[] => CATALOG.filter((t) => t.kind === k);
export const byGenre = (g: GenreSlug): Title[] => CATALOG.filter((t) => t.genres.includes(g));
export const titlesById = (ids: string[]): Title[] => pick(ids);
export const getGenre = (slug: string): Genre | undefined => GENRES.find((g) => g.slug === slug);
export const genreName = (slug: GenreSlug): string => getGenre(slug)?.name ?? slug;

export function getTitle(kind: "movie" | "tv", slug: string): Title | undefined {
  return CATALOG.find((t) => t.slug === slug && (kind === "movie" ? t.kind === "movie" : t.kind !== "movie"));
}

export function hrefFor(t: Pick<Title, "kind" | "slug">): string {
  return t.kind === "movie" ? `/movie/${t.slug}` : `/tv/${t.slug}`;
}

export const kindLabel = (k: Kind): string => (k === "movie" ? "Movie" : k === "series" ? "Series" : "Anime");

export function related(t: Title, limit = 12): Title[] {
  return CATALOG.filter((o) => o.id !== t.id)
    .map((o) => ({ o, s: o.genres.filter((g) => t.genres.includes(g)).length * 2 + (o.kind === t.kind ? 1 : 0) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || b.o.score - a.o.score)
    .slice(0, limit)
    .map((x) => x.o);
}

export function search(query: string): Title[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  return CATALOG.map((t) => {
    const name = t.title.toLowerCase();
    const hay = [t.tagline, t.synopsis, t.creator, t.studio ?? "", ...t.cast, ...t.genres.map(genreName), kindLabel(t.kind)]
      .join(" ")
      .toLowerCase();
    let s = 0;
    if (name === q) s += 100;
    else if (name.startsWith(q)) s += 60;
    else if (name.includes(q)) s += 40;
    for (const term of terms) {
      if (name.includes(term)) s += 12;
      else if (hay.includes(term)) s += 4;
      else return { t, s: 0 };
    }
    return { t, s };
  })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || b.t.score - a.t.score)
    .map((x) => x.t);
}

const WORDS_A = ["Silent", "Hollow", "Burning", "Paper", "Glass", "Midnight", "Distant", "Broken", "Velvet", "Electric", "Crimson", "Last", "Hidden", "Fading", "Golden", "Static"];
const WORDS_B = ["Signal", "Harbor", "Promise", "Orbit", "Garden", "Verdict", "Echo", "Crossing", "Archive", "Lantern", "Meridian", "Reckoning", "Tide", "Cipher", "Overture", "Horizon"];

/** Deterministic placeholder episode names demo content only. */
export function episodeTitle(slug: string, season: number, episode: number): string {
  const h = hashString(`${slug}:${season}`);
  return `${WORDS_A[(h + episode * 5) % 16]} ${WORDS_B[((h >>> 4) + episode * 7) % 16]}`;
}

export function metaLine(t: Title): string {
  if (t.kind === "movie") return `${t.year} · ${t.runtime}`;
  const s = t.seasons?.length ?? 1;
  return `${t.year} · ${s} ${s === 1 ? "Season" : "Seasons"}`;
}

/** Orders titles by editorial popularity (trending order first, then score). */
export function byPopular(items: readonly Title[]): Title[] {
  const rank = (t: Title) => {
    const i = TRENDING.indexOf(t.id);
    return i === -1 ? 100 : i;
  };
  return [...items].sort((a, b) => rank(a) - rank(b) || b.score - a.score);
}
