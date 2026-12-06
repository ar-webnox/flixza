import Link from "next/link";
import { formatDate, genreName, isRated, isUpcoming, kindLabel, metaLine, related, type Title } from "@/lib/catalog";
import { Artwork } from "@/components/ui/Artwork";
import { Icon } from "@/components/ui/Icon";
import { MyListButton } from "@/components/ui/MyListButton";
import { PlayButton } from "@/components/ui/PlayButton";
import { ShareButton } from "@/components/ui/ShareButton";
import { PosterCard } from "@/components/catalog/PosterCard";
import { Rail } from "@/components/catalog/Rail";
import { Episodes } from "./Episodes";

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("");
}

export function TitleDetails({ item }: { item: Title }) {
  const isMovie = item.kind === "movie";
  const upcoming = isUpcoming(item);
  const section = isMovie ? { href: "/movies", label: "Movies" } : item.kind === "anime" ? { href: "/anime", label: "Anime" } : { href: "/tv", label: "TV Shows" };
  const more = related(item);
  const facts: Array<[string, string]> = [
    [isMovie ? "Director" : item.kind === "anime" ? "Origin" : "Creator", item.creator.replace(/^(Director|Created by|Original story by):?\s*/, "")],
    ...(item.studio ? ([["Studio", item.studio]] as Array<[string, string]>) : []),
    [upcoming ? "Premieres" : "Released", formatDate(item.released)],
    ["Status", upcoming ? "Coming soon" : "Available"],
    [isMovie ? "Runtime" : "Episode length", item.runtime],
    ...(!isMovie ? ([["Seasons", String(item.seasons?.length ?? 1)]] as Array<[string, string]>) : []),
    ["Rated", item.maturity],
  ];

  return (
    <>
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
              <div className="poster aspect-2/3 shadow-[0_30px_70px_-20px_var(--violet)]">
                <Artwork item={item} className="absolute inset-0 size-full" />
              </div>
            </div>

            <div>
              <p className="eyebrow anim-up d1 text-violet">{kindLabel(item.kind)}{item.kind === "anime" ? " · Series" : ""}</p>
              <h1 className="anim-up d1 mt-3 text-4xl font-extrabold leading-[0.98] sm:text-5xl lg:text-7xl">{item.title}</h1>
              <p className="anim-up d2 mt-4 text-lg italic text-ink-soft md:text-xl">{item.tagline}</p>
              <div className="anim-up d2 mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-ink-soft">
                {isRated(item) ? (
                  <span className="flex items-center gap-1 rounded-full bg-violet/15 px-2.5 py-1 text-ink"><Icon name="star" size={13} className="text-[#f5b82e]" />{item.score.toFixed(1)}</span>
                ) : (
                  <span className="badge badge-soon h-6 px-2.5 text-[0.65rem]">Coming soon</span>
                )}
                <span className="rounded border border-line-strong px-1.5 py-0.5 text-xs">{item.maturity}</span>
                <span>{metaLine(item)}</span>
                {!isMovie && !upcoming && <span>· {item.runtime} / ep</span>}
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
                <MyListButton id={item.id} title={item.title} />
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

      <div className="wrap mt-6 grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-12">
          <section aria-labelledby="synopsis-h">
            <h2 id="synopsis-h" className="mb-4 text-xl font-extrabold md:text-2xl">Synopsis</h2>
            <p className="max-w-3xl text-lg leading-relaxed text-ink-soft">{item.synopsis}</p>
          </section>
          {!isMovie && !upcoming && <Episodes item={item} />}
          {!isMovie && upcoming && (
            <section aria-labelledby="episodes-h" className="rounded-3xl border border-dashed border-line-strong p-6 md:p-8">
              <h2 id="episodes-h" className="text-xl font-extrabold md:text-2xl">Episodes</h2>
              <p className="mt-2 text-ink-soft">The episode list will be announced closer to the premiere on {formatDate(item.released)}. Add it to My List to keep it handy.</p>
            </section>
          )}
          <section aria-labelledby="cast-h">
            <h2 id="cast-h" className="mb-4 text-xl font-extrabold md:text-2xl">{item.kind === "anime" ? "Voice cast" : "Cast"}</h2>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {item.cast.map((c, i) => (
                <li key={c} className="flex items-center gap-3 rounded-2xl border border-line bg-surface/60 p-3">
                  <span
                    className="grid size-11 shrink-0 place-items-center rounded-full text-sm font-extrabold text-white"
                    style={{ background: `linear-gradient(${135 + i * 40}deg, ${item.palette[1]}, ${item.palette[0]})` }}
                    aria-hidden="true"
                  >
                    {initials(c)}
                  </span>
                  <span className="min-w-0 text-sm font-semibold leading-tight">{c}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside aria-label="Details" className="h-fit lg:sticky lg:top-28">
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

      {more.length > 0 && (
        <Rail title="More like this" eyebrow="Because you looked" className="mt-20">
          {more.map((m) => <PosterCard key={m.id} item={m} />)}
        </Rail>
      )}
    </>
  );
}
