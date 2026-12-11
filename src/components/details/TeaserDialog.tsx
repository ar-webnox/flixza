"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { formatDate, genreName, isUpcoming, kindLabel, type Title } from "@/lib/catalog";
import { castOf, crewOf } from "@/lib/people";
import { usePrefersReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/utils";
import { Artwork } from "@/components/ui/Artwork";
import { Icon } from "@/components/ui/Icon";
import { useDialogOpen } from "@/components/ui/useDialogOpen";

const SCENE_MS = 4200;
const TITLE_MS = 5200;
const TICK = 100;

interface Scene {
  kicker: string;
  line: string;
  title?: boolean;
  ms: number;
}

function buildScenes(item: Title): Scene[] {
  const creator = crewOf(item)[0];
  const cast = castOf(item).filter((c) => c.role !== "Narrator").slice(0, 3).map((c) => c.name);
  const scenes: Scene[] = [
    { kicker: `${kindLabel(item.kind)} · ${item.genres.slice(0, 2).map(genreName).join(" / ")}`, line: item.tagline, ms: SCENE_MS },
    { kicker: creator.role === "Director" ? "Directed by" : creator.role === "Creator" ? "Created by" : "Original story by", line: creator.name, ms: SCENE_MS },
  ];
  if (cast.length) scenes.push({ kicker: item.kind === "anime" ? "Voice cast" : "Starring", line: cast.join("  ·  "), ms: SCENE_MS });
  scenes.push({ kicker: isUpcoming(item) ? `Premieres ${formatDate(item.released)}` : `${item.year} · Rated ${item.maturity}`, line: item.title, title: true, ms: TITLE_MS });
  return scenes;
}

const clock = (ms: number) => `0:${String(Math.floor(ms / 1000)).padStart(2, "0")}`;

/**
 * An in-app animated teaser assembled from the title's own key art and credits.
 * It is not a trailer and carries no third-party media, so it is always safe to show.
 */
export function TeaserDialog({ open, onClose, item }: { open: boolean; onClose: () => void; item: Title }) {
  const ref = useRef<HTMLDialogElement>(null);
  useDialogOpen(ref, open);
  const reduced = usePrefersReducedMotion();
  const scenes = useMemo(() => buildScenes(item), [item]);
  const starts = useMemo(() => scenes.map((_, i) => scenes.slice(0, i).reduce((n, s) => n + s.ms, 0)), [scenes]);
  const total = starts[starts.length - 1] + scenes[scenes.length - 1].ms;

  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (open) {
      setT(0);
      setPlaying(!reduced);
    } else setPlaying(false);
  }, [open, reduced]);

  useEffect(() => {
    if (!open || !playing) return;
    // Advance by real elapsed time so timer jitter or a throttled tab never stretches the timeline.
    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      const dt = now - last;
      last = now;
      setT((v) => Math.min(total, v + dt));
    }, TICK);
    return () => clearInterval(id);
  }, [open, playing, total]);

  useEffect(() => {
    if (t >= total) setPlaying(false);
  }, [t, total]);

  const finished = t >= total;
  const index = Math.min(scenes.length - 1, Math.max(0, starts.findLastIndex((s) => s <= t)));
  const scene = scenes[index];

  const seek = (i: number) => {
    setT(starts[Math.max(0, Math.min(scenes.length - 1, i))]);
  };
  const toggle = () => {
    if (finished) {
      setT(0);
      setPlaying(true);
    } else setPlaying((p) => !p);
  };

  return (
    <dialog
      ref={ref}
      className="flx-dialog flx-dialog-wide"
      aria-label={`Teaser for ${item.title}`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") seek(index + 1);
        else if (e.key === "ArrowLeft") seek(index - 1);
        else if (e.key === " " && !(e.target as HTMLElement).closest("button")) {
          e.preventDefault();
          toggle();
        }
      }}
    >
      {open && (
        <div className="relative aspect-video bg-black text-white">
          {scenes.map((_, i) => (
            <div key={i} className={cn("absolute inset-0 transition-opacity duration-700", i === index ? "opacity-100" : "opacity-0")} aria-hidden="true">
              <div
                className="absolute inset-0 origin-[60%_45%]"
                style={i === index ? { animation: "kenburns 6s ease-out forwards", animationPlayState: playing ? "running" : "paused" } : undefined}
              >
                <Artwork
                  item={{ ...item, slug: `${item.slug}-t${i}`, palette: [item.palette[0], i % 2 ? item.palette[2] : item.palette[1], i % 2 ? item.palette[1] : item.palette[2]] }}
                  variant="backdrop"
                  className="absolute inset-0 size-full"
                />
              </div>
            </div>
          ))}
          <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-black/40" />
          <div className="absolute inset-0 bg-linear-to-r from-black/55 via-transparent to-transparent" />

          <button
            type="button"
            aria-label="Close teaser"
            onClick={() => ref.current?.close()}
            className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-black/55 backdrop-blur transition hover:bg-black/75"
          >
            <Icon name="x" size={18} />
          </button>
          <span className="absolute left-4 top-4 z-10 rounded-full bg-black/55 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] backdrop-blur">
            Animated teaser
          </span>

          <div key={index} className="absolute inset-x-0 bottom-20 px-6 sm:bottom-24 sm:px-10" aria-live="polite">
            <p className="anim-up text-xs font-bold uppercase tracking-[0.18em] text-white/75 sm:text-sm">{scene.kicker}</p>
            <p className={cn("anim-up d1 mt-2 font-display font-extrabold leading-[1.02]", scene.title ? "text-4xl sm:text-6xl" : "max-w-2xl text-2xl sm:text-4xl")}>{scene.line}</p>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-10 flex items-center gap-3 px-4 pb-4 sm:gap-4 sm:px-6 sm:pb-5">
            <button type="button" onClick={toggle} aria-label={finished ? "Replay teaser" : playing ? "Pause teaser" : "Play teaser"} className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-black transition hover:scale-105">
              <Icon name={finished ? "replay" : playing ? "pause" : "play"} size={18} />
            </button>
            <div className="flex flex-1 items-center gap-1.5" role="group" aria-label="Teaser scenes">
              {scenes.map((s, i) => {
                const fill = Math.max(0, Math.min(1, (t - starts[i]) / s.ms));
                return (
                  <button key={i} type="button" onClick={() => seek(i)} aria-label={`Go to scene ${i + 1} of ${scenes.length}`} aria-current={i === index} className="group relative h-6 flex-1">
                    <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/25 transition-all group-hover:h-1.5">
                      <span className="absolute inset-y-0 left-0 rounded-full bg-white" style={{ width: `${fill * 100}%` }} />
                    </span>
                  </button>
                );
              })}
            </div>
            <span className="hidden text-xs font-semibold tabular-nums text-white/80 sm:block">{clock(t)} / {clock(total)}</span>
          </div>
        </div>
      )}
      {open && (
        <p className="border-t border-line px-5 py-3 text-xs text-ink-mute">
          Generated from the key art and credits of {item.title}. This is a teaser, not a licensed trailer.
        </p>
      )}
    </dialog>
  );
}
