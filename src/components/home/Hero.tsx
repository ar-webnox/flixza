"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { genreName, hrefFor, kindLabel, metaLine, type Title } from "@/lib/catalog";
import { usePrefs } from "@/lib/prefs";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/utils";
import { Artwork } from "@/components/ui/Artwork";
import { Icon } from "@/components/ui/Icon";
import { MyListButton } from "@/components/ui/MyListButton";
import { PlayButton } from "@/components/ui/PlayButton";

const INTERVAL = 8000;

export function Hero({ items }: { items: Title[] }) {
  const [index, setIndex] = useState(0);
  const [hold, setHold] = useState(false);
  const reduced = usePrefersReducedMotion();
  const { prefs } = usePrefs();
  const count = items.length;
  const auto = prefs.heroAutoplay && !hold && !reduced && count > 1;

  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count]);

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => clearTimeout(t);
  }, [auto, index, count]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured titles"
      className="relative isolate h-[84svh] min-h-[35rem] max-h-[62rem] w-full overflow-hidden md:h-[88svh] lg:min-h-[40rem]"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocusCapture={() => setHold(true)}
      onBlurCapture={() => setHold(false)}
    >
      {items.map((item, i) => {
        const active = i === index;
        return (
          <div
            key={item.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={!active}
            inert={!active}
            className={cn("absolute inset-0 transition-opacity duration-1000 ease-out", active ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0")}
          >
            {/* Artwork – phones get the portrait key-art, larger screens the widescreen backdrop */}
            <div className={cn("absolute inset-0 origin-[70%_40%]", active && "animate-[kenburns_14s_ease-out_forwards]")}>
              <Artwork item={item} showTitle={false} preserveAspectRatio="xMidYMin slice" className="absolute inset-0 size-full md:hidden" />
              <Artwork item={item} variant="backdrop" preserveAspectRatio="xMaxYMid slice" className="absolute inset-0 hidden size-full md:block" />
            </div>

            {/* Blending to the theme background */}
            <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/85 via-38% to-transparent md:via-bg/15 md:via-30%" />
            <div className="absolute inset-0 hidden bg-linear-to-r from-bg from-8% via-bg/70 via-38% to-transparent md:block" />
            <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-bg/70 to-transparent" />

            <div className="wrap relative flex h-full items-end pb-28 pt-28 md:pb-36 lg:pb-40">
              <div key={active ? "on" : "off"} className="max-w-2xl">
                <p className={cn("eyebrow", active && "anim-up")}>
                  <span className="pulse-dot" />
                  Featured {kindLabel(item.kind)}
                </p>
                <h1 className={cn("mt-4 text-[2.9rem] font-extrabold leading-[0.95] sm:text-6xl lg:text-7xl xl:text-[5.5rem]", active && "anim-up d1")}>
                  {item.title}
                </h1>
                <div className={cn("mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-ink-soft", active && "anim-up d2")}>
                  <span className="flex items-center gap-1 rounded-full bg-violet/15 px-2.5 py-1 text-ink">
                    <Icon name="star" size={13} className="text-[#f5b82e]" />
                    {item.score.toFixed(1)}
                  </span>
                  <span className="rounded border border-line-strong px-1.5 py-0.5 text-xs">{item.maturity}</span>
                  <span>{metaLine(item)}</span>
                  <span className="hidden sm:inline">· {item.genres.slice(0, 3).map(genreName).join(" / ")}</span>
                </div>
                <p className={cn("mt-4 line-clamp-2 max-w-xl text-base md:line-clamp-3 text-ink-soft md:text-lg", active && "anim-up d3")}>{item.synopsis}</p>
                <div className={cn("mt-7 flex flex-wrap items-center gap-3", active && "anim-up d4")}>
                  <PlayButton item={item} />
                  <MyListButton id={item.id} title={item.title} />
                  <Link href={hrefFor(item)} className="btn btn-glass btn-icon" aria-label={`More info about ${item.title}`} title="More info">
                    <Icon name="info" size={19} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Controls */}
      <div className="wrap absolute inset-x-0 bottom-6 z-20 md:bottom-10">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-1 items-center gap-2 md:max-w-md" role="tablist" aria-label="Choose featured title">
            {items.map((item, i) => (
              <button
                key={item.id}
                role="tab"
                aria-selected={i === index}
                aria-label={`Show ${item.title}`}
                onClick={() => go(i)}
                className="group relative h-6 flex-1"
              >
                <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-ink/20 transition-all group-hover:h-1">
                  <span
                    key={`${i === index}-${index}`}
                    className={cn("absolute inset-0 origin-left rounded-full bg-linear-to-r from-violet to-magenta", i < index && "scale-x-100", i > index && "scale-x-0")}
                    style={
                      i === index
                        ? { animation: `hero-progress ${INTERVAL}ms linear forwards`, animationPlayState: auto ? "running" : "paused", animationDuration: reduced ? "1ms" : undefined }
                        : undefined
                    }
                  />
                </span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="mr-2 hidden font-display text-sm font-bold tabular-nums text-ink-mute sm:block">
              <span className="text-ink">{String(index + 1).padStart(2, "0")}</span> / {String(count).padStart(2, "0")}
            </span>
            <button type="button" aria-label="Previous slide" onClick={() => go(index - 1)} className="glass grid size-10 place-items-center rounded-full transition hover:border-violet hover:text-violet">
              <Icon name="chevronLeft" size={18} />
            </button>
            <button type="button" aria-label="Next slide" onClick={() => go(index + 1)} className="glass grid size-10 place-items-center rounded-full transition hover:border-violet hover:text-violet">
              <Icon name="chevronRight" size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
