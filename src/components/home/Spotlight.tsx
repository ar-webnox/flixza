import Link from "next/link";
import { genreName, hrefFor, kindLabel, metaLine, type Title } from "@/lib/catalog";
import { Artwork } from "@/components/ui/Artwork";
import { Icon } from "@/components/ui/Icon";

function Card({ item, large = false }: { item: Title; large?: boolean }) {
  return (
    <Link
      href={hrefFor(item)}
      className="group relative isolate flex h-full min-h-60 overflow-hidden rounded-3xl text-white ring-1 ring-white/10 shadow-[var(--shadow-card)] transition duration-500 hover:shadow-[var(--shadow-glow)]"
    >
      <Artwork
        item={item}
        variant="backdrop"
        className="absolute inset-0 -z-10 size-full transition duration-[1200ms] ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/25 to-transparent" />
      <div className="mt-auto p-5 md:p-7">
        <p className="eyebrow text-white/75">
          {kindLabel(item.kind)} · {genreName(item.genres[0])}
        </p>
        <h3 className={large ? "mt-2 font-display text-3xl font-extrabold leading-[1.05] md:text-5xl" : "mt-2 font-display text-2xl font-extrabold leading-tight"}>
          {item.title}
        </h3>
        <p className={large ? "mt-3 hidden max-w-lg text-white/80 md:line-clamp-2 md:block" : "mt-2 line-clamp-2 text-sm text-white/75"}>{item.tagline}</p>
        <div className="mt-4 flex items-center gap-3 text-sm font-semibold text-white/85">
          <span className="flex items-center gap-1"><Icon name="star" size={14} className="text-[#ffd25e]" />{item.score.toFixed(1)}</span>
          <span aria-hidden="true">·</span>
          <span>{metaLine(item)}</span>
          <span className="ml-auto grid size-9 place-items-center rounded-full bg-white/15 backdrop-blur transition group-hover:bg-white group-hover:text-black">
            <Icon name="arrowRight" size={16} />
          </span>
        </div>
      </div>
    </Link>
  );
}

/** Editorial 1 + 2 layout: one dominant feature and two supporting stories. */
export function Spotlight({ lead, side }: { lead: Title; side: [Title, Title] }) {
  return (
    <section className="wrap" aria-labelledby="spotlight-h">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <p className="eyebrow mb-1.5 text-magenta">Editor&apos;s spotlight</p>
          <h2 id="spotlight-h" className="text-xl font-extrabold sm:text-2xl md:text-[1.7rem]">Worth staying in for</h2>
        </div>
      </div>
      <div className="grid gap-4 md:gap-5 lg:grid-cols-12 lg:grid-rows-2">
        <div className="min-h-[22rem] lg:col-span-8 lg:row-span-2 lg:min-h-[34rem]"><Card item={lead} large /></div>
        <div className="lg:col-span-4"><Card item={side[0]} /></div>
        <div className="lg:col-span-4"><Card item={side[1]} /></div>
      </div>
    </section>
  );
}
