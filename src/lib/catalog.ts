import { crewOf } from "./people";
import type { Trailer } from "./trailers";
import { hashString } from "./utils";

export type Kind = "movie" | "series" | "anime";
export type Motif = "orbit" | "city" | "peaks" | "wave" | "eclipse" | "grid" | "bloom" | "blade";
export type GenreSlug =
  | "action" | "sci-fi" | "drama" | "thriller" | "fantasy"
  | "comedy" | "romance" | "mystery" | "adventure" | "horror"
  | "crime" | "documentary" | "family" | "historical" | "sports"
  | "slice-of-life" | "mecha";

/** Fixed "today" for the demo catalogue so release logic is deterministic (no clock, no hydration drift). */
export const CATALOG_DATE = "2026-12-05";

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
  /** ISO release date. Dates after CATALOG_DATE are upcoming. */
  released: string;
  /** ISO date the title was added to FLIXZA. */
  added: string;
  /** Demo popularity index (higher = more popular). */
  popularity: number;
  /** Demo momentum index for "trending". */
  trend: number;
  /** Official trailer, only when licensed for embedding. None of the fictional demo titles has one. */
  trailer?: Trailer;
}

type RawTitle = Omit<Title, "released" | "added" | "popularity" | "trend">;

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
  { slug: "crime", name: "Crime", blurb: "Heists, investigations and the people who cross the line.", colors: ["#b91c1c", "#6d28d9"] },
  { slug: "documentary", name: "Documentary", blurb: "Real worlds, observed closely.", colors: ["#0f766e", "#0ea5e9"] },
  { slug: "family", name: "Family", blurb: "Big hearts for every age on the sofa.", colors: ["#f59e0b", "#22c55e"] },
  { slug: "historical", name: "Historical", blurb: "The past, rebuilt in vivid detail.", colors: ["#a16207", "#be123c"] },
  { slug: "sports", name: "Sports", blurb: "Underdogs, rivalries and last-second finishes.", colors: ["#16a34a", "#eab308"] },
  { slug: "slice-of-life", name: "Slice of Life", blurb: "Small moments that quietly matter.", colors: ["#f472b6", "#f59e0b"] },
  { slug: "mecha", name: "Mecha", blurb: "Giant machines, human stakes.", colors: ["#2563eb", "#e11d48"] },
];

const RAW: RawTitle[] = [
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
    runtime: "58m", seasons: [10], genres: ["drama", "thriller", "crime"],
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
    runtime: "23m", seasons: [12], genres: ["comedy", "romance", "slice-of-life"],
    studio: "Hoshizora Pictures",
    tagline: "Light one for every little wish.",
    synopsis: "Five very different students are forced to revive their school's dying lantern-making club before the summer festival. A gentle, funny and quietly romantic slice-of-life about friendship, glue and glowing paper.",
    creator: "Original story by Mika Tachibana", cast: ["Nanami Oda", "Riku Shindo", "Hinata Aoki", "Kazuki Moriyama"],
    palette: ["#220a14", "#ff7a8a", "#ffe3a3"], motif: "bloom",
  },
  {
    id: "a6", slug: "crimson-orbit-zero", kind: "anime", title: "Crimson Orbit Zero", year: 2026, maturity: "TV-14", score: 8.3,
    runtime: "24m", seasons: [12], genres: ["sci-fi", "action", "mecha"],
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
  // ───────────── Step 02 additions: movies ─────────────
  {
    id: "m10", slug: "cartographers-of-light", kind: "movie", title: "Cartographers of Light", year: 2025, maturity: "PG", score: 8.1,
    runtime: "1h 36m", genres: ["documentary", "adventure"],
    tagline: "Some places are still waiting to be seen.",
    synopsis: "Three mapmakers spend a decade charting the last unlit places on Earth and slowly begin to argue over whether darkness deserves to stay unmapped. A patient, gorgeous documentary about the cost of knowing everything.",
    creator: "Director: Eliska Moreau", cast: ["Idris Vale", "Tove Brandvold", "Kenji Aldermere"],
    palette: ["#06141f", "#1d8fb0", "#ffe0a8"], motif: "peaks",
  },
  {
    id: "m11", slug: "paper-kingdoms", kind: "movie", title: "Paper Kingdoms", year: 2026, maturity: "PG", score: 7.9,
    runtime: "1h 42m", genres: ["family", "fantasy", "adventure"],
    tagline: "Fold the map. Unfold the world.",
    synopsis: "When nine-year-old Pim folds a torn atlas into a boat, it sails her into a kingdom made entirely of paper. To get home she must befriend an origami dragon, a nervous scissors-knight and a very long story.",
    creator: "Director: Lucinda Okafor-Reyes", cast: ["Wrenna Falk", "Barnaby Osei", "Cleo Marchetti"],
    palette: ["#1a0b3d", "#a24cff", "#ffd9f0"], motif: "bloom",
  },
  {
    id: "m12", slug: "the-long-pitch", kind: "movie", title: "The Long Pitch", year: 2025, maturity: "PG-13", score: 7.8,
    runtime: "2h 03m", genres: ["sports", "drama"],
    tagline: "One more inning. One more chance.",
    synopsis: "A washed-up pitcher takes a coaching job at a failing minor-league club in a town that has stopped believing in it. Over one improbable summer, the team learns to win and he learns to let go.",
    creator: "Director: Marcus Bellweather", cast: ["Dorian Achebe", "Lena Hartmann", "Silas Ortega"],
    palette: ["#06200f", "#2fb36a", "#fff0a0"], motif: "grid",
  },
  {
    id: "m13", slug: "iron-lantern", kind: "movie", title: "Iron Lantern", year: 2024, maturity: "R", score: 8.0,
    runtime: "2h 24m", genres: ["historical", "drama"],
    tagline: "The light that guided a nation through its darkest winter.",
    synopsis: "In 1893, a lamplighter's daughter smuggles news across a frozen border town as rail barons carve up the country. A handsome, sorrowful epic about courage that never made the history books.",
    creator: "Director: Henrike Vasquez", cast: ["Marguerite Salazar", "Anders Pellegrini", "Oyelaran Tate"],
    palette: ["#1a1006", "#b8741a", "#ffe0a0"], motif: "peaks",
  },
  {
    id: "m14", slug: "kill-switch-lullaby", kind: "movie", title: "Kill Switch Lullaby", year: 2026, maturity: "R", score: 7.5,
    runtime: "1h 52m", genres: ["action", "thriller"],
    tagline: "Sleep tight. Or don't.",
    synopsis: "A retired bodyguard is hired to babysit a prototype AI that begins singing lullabies to the people trying to destroy it. A taut, stylish one-night chase through a sleeping city.",
    creator: "Director: Rafaela Quinn", cast: ["Jonas Kessler", "Amani Dlamini", "Vera Ostrow"],
    palette: ["#0a0a12", "#e0243c", "#2de2ff"], motif: "blade",
  },
  {
    id: "m15", slug: "bluebird-heist", kind: "movie", title: "Bluebird Heist", year: 2025, maturity: "PG-13", score: 7.7,
    runtime: "1h 51m", genres: ["crime", "comedy"],
    tagline: "Nobody steals a museum alone.",
    synopsis: "A retired art forger, a shy locksmith and a very enthusiastic getaway driver plan to steal a painting that doesn't officially exist. Warm, quick and delightfully crooked.",
    creator: "Director: Oluwaseun Brandt", cast: ["Philippa Nwosu", "Teodor Valdane", "Cass Whitlock"],
    palette: ["#06142a", "#2f7cff", "#ffd24d"], motif: "city",
  },
  {
    id: "m16", slug: "marigold-lane", kind: "movie", title: "Marigold Lane", year: 2024, maturity: "PG", score: 7.3,
    runtime: "1h 38m", genres: ["family", "comedy"],
    tagline: "The best neighbours come with a few surprises.",
    synopsis: "When a grumpy retiree is outnumbered by the lively family that moves in next door, a feud over a garden fence blossoms into the loudest, funniest friendship on the street.",
    creator: "Director: Odalys Fenwick", cast: ["Hector Amadi", "Linnea Rowe", "Pip Calloway"],
    palette: ["#2a1205", "#f59e0b", "#fff2b0"], motif: "bloom",
  },
  {
    id: "m17", slug: "undertow-hearts", kind: "movie", title: "Undertow Hearts", year: 2026, maturity: "PG-13", score: 7.6,
    runtime: "1h 58m", genres: ["romance", "drama"],
    tagline: "Love pulls hardest where the water runs deepest.",
    synopsis: "A marine biologist and a ferry captain fall for each other across a single stormy season in a tidal town, each carrying a reason they cannot stay. Tender, windswept and quietly devastating.",
    creator: "Director: Imani Thorsen", cast: ["Callista Rune", "Joaquim Adeyemi", "Berit Laufer"],
    palette: ["#071a24", "#1aa6b7", "#ff9ad9"], motif: "wave",
  },
  {
    id: "m18", slug: "the-ninth-bell", kind: "movie", title: "The Ninth Bell", year: 2026, maturity: "R", score: 7.2,
    runtime: "1h 44m", genres: ["horror", "mystery"],
    tagline: "Eight rang true. The ninth is still ringing.",
    synopsis: "A bell conservator is called to a remote monastery to repair a set of eight ancient bells and finds a ninth that no record explains. Every night it rings a little closer to the guest rooms.",
    creator: "Director: Aldous Brenner", cast: ["Thea Karlsen", "Ravi Oyelowo", "Magda Fontaine"],
    palette: ["#0a0714", "#7a1fd1", "#d0f0ff"], motif: "peaks",
  },
  {
    id: "m19", slug: "orchard-of-echoes", kind: "movie", title: "Orchard of Echoes", year: 2027, maturity: "TBA", score: 0,
    runtime: "TBA", genres: ["fantasy", "drama"],
    tagline: "Every tree remembers someone.",
    synopsis: "A grieving cartographer inherits an orchard where each tree whispers a memory of the person who planted it. To save the grove from developers she must listen to all of them, including the one she has been avoiding.",
    creator: "Director: Sunniva Okpara", cast: ["Maren Delacroix", "Taye Ibarra", "Odessa Wynn"],
    palette: ["#12062e", "#a24cff", "#b9f3e4"], motif: "bloom",
  },
  {
    id: "m20", slug: "signal-fires", kind: "movie", title: "Signal Fires", year: 2027, maturity: "TBA", score: 0,
    runtime: "TBA", genres: ["sci-fi", "adventure"],
    tagline: "Light them all. Someone is listening.",
    synopsis: "On a world where the sky has gone silent, a ragtag crew lights a chain of beacons across a thousand-mile ridge to answer a message nobody believes is real. The year's most anticipated original.",
    creator: "Director: Anselm Okoro", cast: ["Tamsin Rhodes", "Jun Hartigan", "Ibrahim Solheim"],
    palette: ["#0a0a22", "#3b5bff", "#ffb347"], motif: "orbit",
  },
  // ───────────── Step 02 additions: TV series ─────────────
  {
    id: "s9", slug: "quarter-mile", kind: "series", title: "Quarter Mile", year: 2025, maturity: "TV-14", score: 8.0,
    runtime: "45m", seasons: [10], genres: ["sports", "drama"],
    tagline: "Every second belongs to somebody.",
    synopsis: "On a cracked outdoor track in a forgotten town, a washed-up sprinter coaches five teenagers chasing a single scholarship. A rousing, heartfelt ensemble about speed, fear and showing up.",
    creator: "Created by Marlowe Adeyinka", cast: ["Ximena Ostrander", "Dewitt Okoye", "Nia Calloway", "Soren Valdis"],
    palette: ["#1e0904", "#ff6a1f", "#fff0a0"], motif: "grid",
  },
  {
    id: "s10", slug: "blackwater-ledger", kind: "series", title: "Blackwater Ledger", year: 2024, maturity: "TV-MA", score: 8.4,
    runtime: "55m", seasons: [8, 8], genres: ["crime", "thriller", "drama"],
    tagline: "Follow the money. Lose everything else.",
    synopsis: "A forensic accountant is quietly recruited by a port syndicate that needs its books to vanish. As she cooks the numbers she begins to cook an escape and the ledger starts keeping a record of her too.",
    creator: "Created by Esmé Dragunov", cast: ["Rosalind Achterberg", "Matthias Oyelaran", "Pilar Quist", "Daniil Marchetti"],
    palette: ["#050b14", "#1f5fa8", "#d9f1ff"], motif: "city",
  },
  {
    id: "s11", slug: "wild-frontiers", kind: "series", title: "Wild Frontiers", year: 2025, maturity: "TV-PG", score: 8.6,
    runtime: "50m", seasons: [6], genres: ["documentary", "adventure"],
    tagline: "The last wild places, closer than ever.",
    synopsis: "Six hour-long films follow the scientists, rangers and storytellers working at the edge of the world's last wild landscapes. Breathtaking, unhurried and made to be seen on the biggest screen you own.",
    creator: "Created by Halvard Nkemelu", cast: ["Narrated by Idris Vale", "Featuring Dr. Ada Wennerholm", "Featuring Pablo Estrada-Quin"],
    palette: ["#06141f", "#2f9fb0", "#fff0b0"], motif: "peaks",
  },
  {
    id: "s12", slug: "the-emberline", kind: "series", title: "The Emberline", year: 2025, maturity: "TV-14", score: 7.9,
    runtime: "58m", seasons: [8], genres: ["historical", "drama"],
    tagline: "A railway. A rebellion. A family caught between.",
    synopsis: "In 1880s river country, the building of a great railway splits a family of ferrymen between loyalty and progress. Sweeping, richly costumed and grounded in small, honest choices.",
    creator: "Created by Cordelia Aguirre", cast: ["Beatrix Oladele", "Ephraim Lindqvist", "Marisol Teague", "Casimir Hale"],
    palette: ["#1f0f05", "#c4452a", "#ffd9a0"], motif: "peaks",
  },
  {
    id: "s13", slug: "pocket-universe", kind: "series", title: "Pocket Universe", year: 2024, maturity: "TV-Y7", score: 7.8,
    runtime: "24m", seasons: [10, 10], genres: ["family", "comedy", "adventure"],
    tagline: "Big adventures come in small packages.",
    synopsis: "Siblings Juno and Bix discover that their grandfather's pocket watch opens doors to tiny planets, each with its own rules and very strong opinions. Colourful, clever and lovely to watch together.",
    creator: "Created by Perdita Akintola", cast: ["Mabel Nwachukwu", "Tobias Greer", "Lola Vasconcelos"],
    palette: ["#0b1230", "#7c4dff", "#ffd24d"], motif: "orbit",
  },
  {
    id: "s14", slug: "night-shift-notes", kind: "series", title: "Night Shift Notes", year: 2026, maturity: "TV-14", score: 8.1,
    runtime: "30m", seasons: [8], genres: ["comedy", "drama"],
    tagline: "Everyone has a story at 3 a.m.",
    synopsis: "A cast of overnight workers at a twenty-four-hour clinic, diner and laundromat cross paths in the quiet hours. Funny, tender and unexpectedly moving, with a different story at the heart of every episode.",
    creator: "Created by Tilda Ferreira-Wong", cast: ["Obadiah Winslow", "Priyanka Seaborne", "Dmitri Okonjo", "Hattie Marsh"],
    palette: ["#0b1020", "#5a6fe0", "#ffe9a0"], motif: "city",
  },
  {
    id: "s15", slug: "radius-9", kind: "series", title: "Radius 9", year: 2026, maturity: "TV-14", score: 8.0,
    runtime: "47m", seasons: [10], genres: ["sci-fi", "action"],
    tagline: "Nine kilometres. Nowhere to hide.",
    synopsis: "A containment zone shrinks by one kilometre every day and a ragged team of couriers must cross it with the one thing the world needs. A relentless, inventive thriller that never stops moving.",
    creator: "Created by Oskar Valmont", cast: ["Zainab Kirkwood", "Lucas Ordonez", "Freya Underhill", "Tendai Brooks"],
    palette: ["#0a0a18", "#e0243c", "#ffb347"], motif: "orbit",
  },
  {
    id: "s16", slug: "the-understudy", kind: "series", title: "The Understudy", year: 2026, maturity: "TV-14", score: 7.9,
    runtime: "50m", seasons: [8], genres: ["mystery", "drama"],
    tagline: "Every great role starts with someone else's exit.",
    synopsis: "When a Broadway star disappears hours before opening night, her understudy steps into the spotlight and into a mystery that follows her offstage. Glamorous, twisty and impossible to stop watching.",
    creator: "Created by Beatrice Ainsworth", cast: ["Valentina Oyelaran", "Giles Montrose", "Anya Strand", "Kofi Brightwell"],
    palette: ["#1c0620", "#c0289f", "#ffe0a8"], motif: "eclipse",
  },
  {
    id: "s17", slug: "lowlight", kind: "series", title: "Lowlight", year: 2027, maturity: "TBA", score: 0,
    runtime: "TBA", seasons: [8], genres: ["thriller", "sci-fi"],
    tagline: "When the lights go out, someone is counting.",
    synopsis: "A city begins losing hours of the night and a lighting engineer realises the missing time is being used for something. A slow-burn conspiracy thriller coming next year.",
    creator: "Created by Ines Calloway", cast: ["Vesper Adeyemi", "Callum Reyes-Hart", "Odette Marsh"],
    palette: ["#050510", "#5a3cff", "#ff4fd8"], motif: "city",
  },
  {
    id: "s18", slug: "crown-of-salt", kind: "series", title: "Crown of Salt", year: 2027, maturity: "TBA", score: 0,
    runtime: "TBA", seasons: [8], genres: ["fantasy", "drama"],
    tagline: "A throne built on the tide.",
    synopsis: "A drowned kingdom resurfaces every hundred years and the heirs who claim it must survive one night above the waves. A lavish, mythic fantasy epic arriving next spring.",
    creator: "Created by Odalys Verrett", cast: ["Seraphina Ng", "Lucan Aldridge", "Bertrand Okeke"],
    palette: ["#041527", "#1c7ee0", "#f4e8ff"], motif: "wave",
  },
  // ───────────── Step 02 additions: anime ─────────────
  {
    id: "a9", slug: "ironclad-seraph", kind: "anime", title: "Ironclad Seraph", year: 2026, maturity: "TV-14", score: 8.5,
    runtime: "24m", seasons: [12], genres: ["mecha", "action", "sci-fi"],
    studio: "Lumen Ink Studio",
    tagline: "Wings of steel. A heart of glass.",
    synopsis: "Teenage pilot Mio Kuroda inherits a mech that is rumoured to be haunted by its last pilot. As the war reaches her city, she must learn to fight alongside a ghost who remembers everything.",
    creator: "Original story by Takeru Ibuki", cast: ["Mio Kuroda", "Sora Nanjo", "Daigo Marumiya"],
    palette: ["#0b0b1c", "#4a5fe0", "#ff7a5a"], motif: "blade",
  },
  {
    id: "a10", slug: "tatami-sunday", kind: "anime", title: "Tatami Sunday", year: 2025, maturity: "TV-PG", score: 7.9,
    runtime: "23m", seasons: [12], genres: ["slice-of-life", "comedy"],
    studio: "Hoshizora Pictures",
    tagline: "A quiet week, one cup of tea at a time.",
    synopsis: "Four housemates share a creaky old home and one very large cat. Each episode is a gentle, funny snapshot of ordinary days: slow breakfasts, long naps and small kindnesses.",
    creator: "Original story by Harumi Oshiro", cast: ["Nene Kaido", "Taiga Mori", "Ayaka Sone", "Shun Irie"],
    palette: ["#1f1408", "#c98a3a", "#fff0c0"], motif: "bloom",
  },
  {
    id: "a11", slug: "lastwave-striker", kind: "anime", title: "Lastwave Striker", year: 2025, maturity: "TV-PG", score: 8.1,
    runtime: "24m", seasons: [12, 12], genres: ["sports", "drama"],
    studio: "Northgate Animation",
    tagline: "One more wave. One more chance.",
    synopsis: "A shy high-school surfer with a broken board joins the one club in town that still believes in her. Together they chase a national title at the break everyone calls impossible.",
    creator: "Original story by Rika Hasegawa", cast: ["Kaito Namura", "Sumire Okabe", "Jiro Takanashi"],
    palette: ["#041527", "#1c9be0", "#fff2a0"], motif: "wave",
  },
  {
    id: "a12", slug: "moonbridge-detectives", kind: "anime", title: "Moonbridge Detectives", year: 2024, maturity: "TV-14", score: 8.0,
    runtime: "24m", seasons: [12], genres: ["mystery", "comedy"],
    studio: "Hoshizora Pictures",
    tagline: "Small town. Big cases. Bigger snacks.",
    synopsis: "Two part-time detectives, a retired cop and a very observant crow solve the strange cases of a seaside town. Cosy, clever and endlessly rewatchable.",
    creator: "Original story by Mitsuki Aoyama", cast: ["Rei Takemoto", "Yuna Hirata", "Goro Sasagawa"],
    palette: ["#0c0a2a", "#6d3bf0", "#ffe45e"], motif: "city",
  },
  {
    id: "a13", slug: "gilded-hour", kind: "anime", title: "Gilded Hour", year: 2025, maturity: "TV-14", score: 8.2,
    runtime: "25m", seasons: [12], genres: ["historical", "romance", "drama"],
    studio: "Lumen Ink Studio",
    tagline: "Love in the last light of an era.",
    synopsis: "In a lantern-lit capital on the edge of modernity, a court musician and a young inventor meet by accident and keep meeting on purpose. A graceful period romance told with luminous watercolour animation.",
    creator: "Original story by Sayuri Kitamura", cast: ["Akane Fujisawa", "Reo Shinozaki", "Michiru Hanada"],
    palette: ["#1c1006", "#c9892a", "#ffe9b0"], motif: "eclipse",
  },
  {
    id: "a14", slug: "stardust-bakery", kind: "anime", title: "Stardust Bakery", year: 2024, maturity: "TV-Y7", score: 7.7,
    runtime: "23m", seasons: [12], genres: ["slice-of-life", "family"],
    studio: "Hoshizora Pictures",
    tagline: "Fresh from the oven. Dusted with wishes.",
    synopsis: "A cheerful girl inherits her grandmother's bakery, where every pastry grants one tiny, very specific wish. A warm, sweet series for the whole family.",
    creator: "Original story by Chiharu Yoshino", cast: ["Poppy Arakawa", "Daisuke Orihara", "Mimi Katayama"],
    palette: ["#220a14", "#ff9ab0", "#fff0d0"], motif: "bloom",
  },
  {
    id: "a15", slug: "neon-ninja-club", kind: "anime", title: "Neon Ninja Club", year: 2026, maturity: "TV-14", score: 7.8,
    runtime: "24m", seasons: [12], genres: ["action", "comedy"],
    studio: "Northgate Animation",
    tagline: "Stealth is overrated.",
    synopsis: "Five very loud students accidentally form a ninja club at a school that has never needed one. Fast, funny and packed with spectacular, ridiculous fights.",
    creator: "Original story by Kenta Hoshiyama", cast: ["Ibuki Nakagawa", "Rena Tsukino", "Jun Eto"],
    palette: ["#0b0620", "#e03f9a", "#7cf0ff"], motif: "grid",
  },
  {
    id: "a16", slug: "hollow-bell-village", kind: "anime", title: "Hollow Bell Village", year: 2026, maturity: "TV-MA", score: 7.9,
    runtime: "24m", seasons: [12], genres: ["horror", "mystery"],
    studio: "Northgate Animation",
    tagline: "Don't answer when it rings.",
    synopsis: "A reporter investigating a mountain village discovers that every home has a bell that has never been rung. Atmospheric and unsettling, with some of the year's most striking animation.",
    creator: "Original story by Reiji Yamashiro", cast: ["Haru Ogasawara", "Ema Kitagawa", "Takumi Shiraishi"],
    palette: ["#050b0b", "#3a7f8f", "#e0f0ff"], motif: "peaks",
  },
  {
    id: "a17", slug: "voidwalker-saga", kind: "anime", title: "Voidwalker Saga", year: 2027, maturity: "TBA", score: 0,
    runtime: "TBA", seasons: [12], genres: ["fantasy", "adventure"],
    studio: "Lumen Ink Studio",
    tagline: "Step between the stars.",
    synopsis: "A boy who can walk through the void between worlds is the only one who can guide a dying star home. A sweeping fantasy epic from the team behind Skyforge Academy.",
    creator: "Original story by Aoi Takamure", cast: ["Ren Aizawa", "Mio Kitazato", "Sana Mikage"],
    palette: ["#0b0630", "#8b5cff", "#7cf0ff"], motif: "orbit",
  },
  {
    id: "a18", slug: "chrome-tide", kind: "anime", title: "Chrome Tide", year: 2027, maturity: "TBA", score: 0,
    runtime: "TBA", seasons: [12], genres: ["mecha", "sci-fi"],
    studio: "Hoshizora Pictures",
    tagline: "The ocean is awake.",
    synopsis: "When a drowned city's machines rise from the sea, a crew of reluctant pilots must hold the line. The next chapter in the studio behind Crimson Orbit Zero.",
    creator: "Original story by Daigo Fujimura", cast: ["Aki Tsukishiro", "Ryo Kanzaki", "Mei Ishikura"],
    palette: ["#041527", "#2f9fb0", "#ff7a8a"], motif: "wave",
  },
];

/** Demo dates + metrics, kept separate from the editorial copy: [released, added, popularity, trend]. */
const META: Record<string, [string, string, number, number]> = {
  m1: ["2026-10-23", "2026-10-23", 940, 98], m2: ["2025-03-14", "2026-11-20", 610, 52], m3: ["2026-07-17", "2026-08-01", 760, 70],
  m4: ["2024-11-08", "2026-09-05", 520, 40], m5: ["2025-06-20", "2026-10-12", 600, 48], m6: ["2026-11-27", "2026-11-27", 900, 96],
  m7: ["2025-09-12", "2026-06-18", 480, 35], m8: ["2024-02-09", "2026-07-30", 470, 30], m9: ["2025-10-31", "2026-10-31", 540, 60],
  m10: ["2025-04-18", "2026-11-18", 420, 30], m11: ["2026-06-12", "2026-11-12", 650, 62], m12: ["2025-09-26", "2026-12-03", 550, 64],
  m13: ["2024-10-18", "2026-10-25", 440, 26], m14: ["2026-08-21", "2026-11-05", 610, 68], m15: ["2025-05-30", "2026-12-02", 580, 55],
  m16: ["2024-12-13", "2026-11-22", 390, 22], m17: ["2026-02-13", "2026-11-08", 520, 44], m18: ["2026-10-30", "2026-10-30", 630, 74],
  m19: ["2027-01-22", "2026-11-10", 700, 78], m20: ["2027-03-12", "2026-11-24", 760, 85],
  s1: ["2025-05-02", "2025-05-02", 980, 90], s2: ["2024-09-20", "2026-12-01", 870, 84], s3: ["2026-04-10", "2026-04-10", 700, 66],
  s4: ["2025-08-08", "2026-05-22", 640, 45], s5: ["2026-09-25", "2026-09-25", 800, 80], s6: ["2025-10-17", "2026-10-17", 560, 58],
  s7: ["2024-03-01", "2026-03-10", 590, 33], s8: ["2025-07-11", "2026-02-14", 500, 28],
  s9: ["2025-09-05", "2026-11-30", 560, 52], s10: ["2024-11-15", "2026-12-04", 720, 76], s11: ["2025-03-21", "2026-10-20", 500, 38],
  s12: ["2025-11-07", "2026-11-14", 460, 34], s13: ["2024-05-17", "2026-11-02", 530, 31], s14: ["2026-05-29", "2026-12-01", 570, 59],
  s15: ["2026-10-09", "2026-10-09", 690, 77], s16: ["2026-11-13", "2026-11-13", 620, 81], s17: ["2027-01-15", "2026-11-17", 740, 87],
  s18: ["2027-02-19", "2026-12-02", 680, 83],
  a1: ["2026-10-02", "2026-10-02", 960, 95], a2: ["2025-04-05", "2026-11-15", 780, 72], a3: ["2024-07-12", "2026-08-20", 640, 42],
  a4: ["2025-01-17", "2026-11-28", 830, 82], a5: ["2024-10-04", "2026-06-02", 450, 26], a6: ["2026-11-06", "2026-11-06", 740, 88],
  a7: ["2025-10-10", "2026-10-10", 610, 56], a8: ["2024-04-19", "2026-04-28", 430, 24],
  a9: ["2026-08-14", "2026-11-26", 710, 73], a10: ["2025-07-04", "2026-11-16", 400, 27], a11: ["2025-10-24", "2026-11-09", 520, 46],
  a12: ["2024-08-09", "2026-10-28", 460, 29], a13: ["2025-12-12", "2026-12-04", 560, 61], a14: ["2024-06-07", "2026-11-21", 410, 25],
  a15: ["2026-07-24", "2026-09-14", 590, 50], a16: ["2026-11-20", "2026-11-20", 640, 79], a17: ["2027-04-09", "2026-11-19", 790, 89],
  a18: ["2027-01-29", "2026-11-29", 720, 86],
};

export const CATALOG: readonly Title[] = RAW.map((t) => {
  const [released, added, popularity, trend] = META[t.id];
  return { ...t, released, added, popularity, trend };
});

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
    const hay = [t.tagline, t.synopsis, t.creator, t.studio ?? "", ...t.cast, ...crewOf(t).map((c) => c.name), ...t.genres.map(genreName), kindLabel(t.kind)]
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

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "12 Mar 2027". Manual formatting keeps server and client output identical. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export const isUpcoming = (t: Pick<Title, "released">): boolean => t.released > CATALOG_DATE;
export const isRated = (t: Pick<Title, "score">): boolean => t.score > 0;

function daysBetween(fromIso: string, toIso: string): number {
  const a = Date.parse(fromIso + "T00:00:00Z");
  const b = Date.parse(toIso + "T00:00:00Z");
  return Math.round((b - a) / 86_400_000);
}

/** Released within the last 45 days of the demo date. */
export const isNew = (t: Pick<Title, "released">): boolean => !isUpcoming(t) && daysBetween(t.released, CATALOG_DATE) <= 45;

export function metaLine(t: Title): string {
  if (isUpcoming(t)) return `Coming ${formatDate(t.released)}`;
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
