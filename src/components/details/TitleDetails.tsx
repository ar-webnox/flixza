import Link from "next/link";
import { formatDate, genreName, isRated, isUpcoming, kindLabel, metaLine, type Title } from "@/lib/catalog";
import { nextAiring, shortDate, weekday } from "@/lib/episodes";
import { crewOf } from "@/lib/people";
import { recommendedTitles, sameCast, similarTitles } from "@/lib/recommend";
import { Artwork } from "@/components/ui/Artwork";
import { Icon } from "@/components/ui/Icon";
import { FavoriteButton } from "@/components/ui/FavoriteButton";
import { MyListButton } from "@/components/ui/MyListButton";
import { PlayButton } from "@/components/ui/PlayButton";
import { ShareButton } from "@/components/ui/ShareButton";
import { PosterCard } from "@/components/catalog/PosterCard";
import { Rail } from "@/components/catalog/Rail";
import { CastCrew } from "./CastCrew";
import { DetailsNav, type DetailsNavItem } from "./DetailsNav";
import { Episodes } from "./Episodes";
import { RatingPanel } from "./RatingPanel";
import { TrailerButton } from "./TrailerButton";
import { ViewTracker } from "./ViewTracker";

export function TitleDetails({ item }: { item: Title }) {
  const isMovie = item.kind === "movie";
  const upcoming = isUpcoming(item);
  const section = isMovie ? { href: "/movies", label: "Movies" } : item.kind === "anime" ? { href: "/anime", label: "Anime" } : { href: "/tv", label: "TV Shows" };

  const similar = similarTitles(item);
  const withCast = sameCast(item);
  const recommended = recommendedTitles(item, similar);
  const releasing = nextAiring(item);
  const lead = crewOf(item)[0];

  const facts: Array<[string, string]> = [
    [lead.role, lead.name],
    ...(item.studio ? ([["Studio", item.studio]] as Array<[string, string]>) : []),
    [upcoming ? "Premieres" : "Released", formatDate(item.released)],
    ["Status", upcoming ? "Coming soon" : releasing ? "Currently airing" : "Available"],
    [isMovie ? "Runtime" : "Episode length", item.runtime],
    ...(!isMovie ? ([["Seasons", String(item.seasons?.length ?? 1)]] as Array<[string, string]>) : []),
    ["Rated", item.maturity],
  ];

  const nav: DetailsNavItem[] = [
    { id: "overview", label: "Overview" },
    ...(!isMovie ? [{ id: "episodes", label: "Episodes" }] : []),
    { id: "cast", label: "Cast & crew" },
    ...(similar.length ? [{ id: "similar", label: "Similar" }] : []),
    ...(recommended.length ? [{ id: "recommended", label: "Recommended" }] : []),
  ];

  return (
    <>
      <ViewTracker id={item.id} />
      <div className="relative isolate overflow-hidden">
        <Artwork item={item} variant="backdrop" preserveAspectRatio="xMaxYMid slice" className="absolute inset-0 -z-20 size-full" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-bg via-bg/80 to-bg/30" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-bg via-bg/70 to-transparent" />

        <div className="wrap pb-12 pt-24 md:pb-16 md:pt-32">
          <nav aria-label="Breadcrumb" className="anim-in mb-8 flex items-center gap-2 text-sm text-ink-mute">
            <Link href="/" className="transition hover:text-ink">Home</Link>
            <Icon name="chevronRight" size={14} />
            <Link href={section.href} className="transition hover:text-ink">{section.label}</Link>
            <Icon name="chevronRight" size={14} />
            <span aria-current="page" className="truncate text-ink-soft">{item.title}</span>
          </nav>

          <div className="grid items-end gap-8 sm:grid-cols-[13rem_1fr] md:grid-cols-[15rem_1fr] md:gap-12 lg:grid-cols-[18rem_1fr]">
            <div className="anim-up mx-auto w-44 sm:mx-0 sm:w-full">
              <div className="poster aspect-2/3 shadow-[0_30px_70px_-20px_var(--accent)]">
                <Artwork item={item} className="absolute inset-0 size-full" />
              </div>
            </div>

            <div>
              <p className="eyebrow anim-up d1 text-accent">{kindLabel(item.kind)}{item.kind === "anime" ? " · Series" : ""}</p>
              <h1 className="anim-up d1 mt-3 text-4xl font-extrabold leading-[0.98] sm:text-5xl lg:text-7xl">{item.title}</h1>
              <p className="anim-up d2 mt-4 text-lg italic text-ink-soft md:text-xl">{item.tagline}</p>
              <div className="anim-up d2 mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-ink-soft">
                {isRated(item) ? (
                  <span className="flex items-center gap-1 rounded-full bg-accent/15 px-2.5 py-1 text-ink"><Icon name="star" size={13} className="text-[#f5b82e]" />{item.score.toFixed(1)}</span>
                ) : (
                  <span className="badge badge-soon h-6 px-2.5 text-[0.65rem]">Coming soon</span>
                )}
                <span className="rounded border border-line-strong px-1.5 py-0.5 text-xs">{item.maturity}</span>
                <span>{metaLine(item)}</span>
                {!isMovie && !upcoming && <span>· {item.runtime} / ep</span>}
                {releasing && (
                  <span className="badge badge-soon h-6 px-2.5 text-[0.65rem]">
                    New episode {weekday(releasing.episode.airDate)} {shortDate(releasing.episode.airDate)}
                  </span>
                )}
              </div>
              <div className="anim-up d3 mt-7 flex flex-wrap items-center gap-3">
                {upcoming ? (
                  <button type="button" disabled className="btn btn-glass cursor-not-allowed opacity-80">
                    <Icon name="calendar" size={18} />
                    Premieres {formatDate(item.released)}
                  </button>
                ) : (
                  <PlayButton item={item} label={isMovie ? "Play movie" : "Play S1 E1"} />
                )}
                <TrailerButton item={item} />
                <MyListButton id={item.id} title={item.title} />
                <FavoriteButton id={item.id} title={item.title} variant="glass" />
                <ShareButton title={item.title} />
              </div>
              <ul className="anim-up d4 mt-6 flex flex-wrap gap-2">
                {item.genres.map((g) => (
                  <li key={g}><Link href={`/genres/${g}`} className="chip">{genreName(g)}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <DetailsNav items={nav} />

      <div className="wrap mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-14">
          <section id="overview" aria-labelledby="overview-h" className="scroll-mt-40">
            <h2 id="overview-h" className="mb-4 text-xl font-extrabold md:text-2xl">Overview</h2>
            <p className="max-w-3xl text-lg leading-relaxed text-ink-soft">{item.synopsis}</p>
            {releasing && (
              <p className="mt-5 flex max-w-3xl items-start gap-3 rounded-2xl border border-accent-2/30 bg-accent-2/10 p-4 text-sm">
                <Icon name="calendar" size={18} className="mt-0.5 shrink-0 text-accent-2" />
                <span>
                  <span className="font-bold">Next episode: S{releasing.season} E{releasing.episode.number}, {releasing.episode.title}.</span>{" "}
                  <span className="text-ink-soft">Airs {weekday(releasing.episode.airDate)} {shortDate(releasing.episode.airDate)}.</span>
                </span>
              </p>
            )}
            <div className="mt-6 max-w-3xl"><RatingPanel item={item} /></div>
          </section>

          {!isMovie && !upcoming && <Episodes item={item} />}
          {!isMovie && upcoming && (
            <section id="episodes" aria-labelledby="episodes-h" className="scroll-mt-40 rounded-3xl border border-dashed border-line-strong p-6 md:p-8">
              <h2 id="episodes-h" className="text-xl font-extrabold md:text-2xl">Episodes</h2>
              <p className="mt-2 text-ink-soft">The episode list will be announced closer to the premiere on {formatDate(item.released)}. Add it to My List to keep it handy.</p>
            </section>
          )}

          <CastCrew item={item} />
        </div>

        <aside aria-label="Details" className="h-fit lg:sticky lg:top-40">
          <dl className="glass grid gap-4 rounded-3xl p-6">
            {facts.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4 border-b border-line pb-4 last:border-0 last:pb-0">
                <dt className="text-sm text-ink-mute">{k}</dt>
                <dd className="text-right text-sm font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <div className="mt-20 flex flex-col gap-16 md:mt-24">
        {similar.length > 0 && (
          <Rail id="similar" icon="sparkle" title="Similar titles" eyebrow="More like this">
            {similar.map((m) => <PosterCard key={m.id} item={m} />)}
          </Rail>
        )}
        {withCast.length > 0 && (
          <Rail id="same-cast" icon="user" title="More from the cast" eyebrow="Familiar faces">
            {withCast.map((m) => <PosterCard key={m.id} item={m} />)}
          </Rail>
        )}
        {recommended.length > 0 && (
          <Rail id="recommended" icon="flame" title="You might also like" eyebrow="Recommended">
            {recommended.map((m) => <PosterCard key={m.id} item={m} />)}
          </Rail>
        )}
      </div>
    </>
  );
}
