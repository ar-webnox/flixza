"use client";

import { useMemo, useRef, useState } from "react";
import type { Title } from "@/lib/catalog";
import { defaultSeason, seasonCount, seasonEpisodes, seasonInfo, shortDate, upNext, type EpisodeInfo } from "@/lib/episodes";
import { episodeKey, useWatched } from "@/lib/watched";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { PlaybackNotice } from "@/components/ui/PlaybackNotice";

interface CardProps {
  item: Title;
  season: number;
  ep: EpisodeInfo;
  watched: boolean;
  onToggle: () => void;
  onPlay: () => void;
}

function EpisodeCard({ item, season, ep, watched, onToggle, onPlay }: CardProps) {
  const [open, setOpen] = useState(false);
  const [p0, p1, p2] = item.palette;
  const long = ep.description.length > 115;
  return (
    <li
      id={`ep-${season}-${ep.number}`}
      data-watched={watched}
      className={cn("group flex scroll-mt-44 gap-3.5 rounded-2xl border border-line bg-surface/60 p-2.5 transition hover:border-violet/50 hover:bg-surface sm:gap-5 sm:p-3", !ep.aired && "opacity-90")}
    >
      <button
        type="button"
        onClick={onPlay}
        disabled={!ep.aired}
        aria-label={ep.aired ? `Play season ${season} episode ${ep.number}, ${ep.title}` : `${ep.title} airs ${shortDate(ep.airDate)}`}
        className="relative grid aspect-video w-32 shrink-0 place-items-center self-start overflow-hidden rounded-xl text-left sm:w-52 disabled:cursor-not-allowed"
        style={{ background: `linear-gradient(${120 + ep.number * 17}deg, ${p0}, ${p1} 70%, ${p2})` }}
      >
        <span className="font-display text-4xl font-extrabold text-white/25 sm:text-5xl">{String(ep.number).padStart(2, "0")}</span>
        {ep.aired ? (
          <span className="absolute inset-0 grid place-items-center bg-black/40 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
            <span className="grid size-11 place-items-center rounded-full bg-white text-black"><Icon name="play" size={20} /></span>
          </span>
        ) : (
          <span className="absolute inset-0 grid place-items-center bg-black/50 text-center text-white">
            <span className="px-2 text-[0.7rem] font-bold leading-tight sm:text-xs">
              <Icon name="calendar" size={16} className="mx-auto mb-1" />
              Airs {shortDate(ep.airDate)}
            </span>
          </span>
        )}
        <span className="absolute bottom-1.5 right-1.5 rounded bg-black/65 px-1.5 py-0.5 text-[0.65rem] font-bold text-white">{ep.runtime}</span>
        {watched && (
          <span className="absolute left-1.5 top-1.5 grid size-6 place-items-center rounded-full bg-violet text-white shadow-[0_0_14px_var(--violet)]">
            <Icon name="check" size={13} strokeWidth={3} />
          </span>
        )}
      </button>

      <div className="min-w-0 flex-1 py-0.5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h3 className="min-w-0 text-[0.95rem] font-bold leading-tight sm:text-base">
            <span className="mr-1.5 text-ink-mute">{ep.number}.</span>
            {ep.title}
          </h3>
          {ep.finale && <span className="badge badge-new">Finale</span>}
          {!ep.aired && <span className="badge badge-soon">Soon</span>}
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-mute">
          <Icon name="clock" size={12} />
          {ep.runtime}
          <span aria-hidden="true">·</span>
          {ep.aired ? `Aired ${shortDate(ep.airDate)}` : `Airs ${shortDate(ep.airDate)}`}
        </p>
        <p className={cn("mt-2 text-sm leading-relaxed text-ink-soft", !open && "line-clamp-2")}>{ep.description}</p>
        {long && (
          <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="mt-1 text-xs font-bold text-violet hover:underline">
            {open ? "Show less" : "Read more"}
          </button>
        )}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" className="btn btn-primary btn-sm" onClick={onPlay} disabled={!ep.aired}>
            <Icon name="play" size={14} />
            Play
          </button>
          <button
            type="button"
            className="chip h-10"
            aria-pressed={watched}
            onClick={onToggle}
            disabled={!ep.aired}
            title={watched ? "Mark as unwatched" : "Mark as watched"}
          >
            <Icon name="check" size={14} strokeWidth={2.6} />
            {watched ? "Watched" : "Mark watched"}
          </button>
        </div>
      </div>
    </li>
  );
}

export function Episodes({ item }: { item: Title }) {
  const seasons = seasonCount(item);
  const [season, setSeason] = useState(() => defaultSeason(item));
  const [notice, setNotice] = useState<{ season: number; ep: EpisodeInfo } | null>(null);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const watched = useWatched(item.slug);

  const info = seasonInfo(item, season);
  const eps = useMemo(() => seasonEpisodes(item, season), [item, season]);
  const aired = eps.filter((e) => e.aired);
  const done = aired.filter((e) => watched.has(season, e.number)).length;
  const allDone = aired.length > 0 && done === aired.length;
  const next = upNext(item, watched.has);

  const jump = (s: number, n: number) => {
    setSeason(s);
    requestAnimationFrame(() => document.getElementById(`ep-${s}-${n}`)?.scrollIntoView({ behavior: "smooth", block: "center" }));
  };

  function onTabKey(e: React.KeyboardEvent, i: number) {
    const to = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? seasons - 1 : null;
    if (to === null) return;
    e.preventDefault();
    const n = (to + seasons) % seasons;
    setSeason(n + 1);
    tabs.current?.[n]?.focus();
  }

  return (
    <section id="episodes" aria-labelledby="episodes-h" className="scroll-mt-40">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <h2 id="episodes-h" className="text-xl font-extrabold md:text-2xl">Episodes</h2>
        <p className="text-sm text-ink-mute">{seasons} {seasons === 1 ? "season" : "seasons"}</p>
      </div>

      {next && (
        <div className="glass mb-6 flex flex-col gap-4 rounded-3xl p-4 sm:flex-row sm:items-center sm:p-5">
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-violet to-magenta text-white shadow-[0_10px_24px_-8px_var(--violet)]">
              <Icon name={next.mode === "caught-up" ? "check" : "play"} size={24} strokeWidth={next.mode === "caught-up" ? 2.6 : undefined} />
            </span>
            <div className="min-w-0">
              <p className="eyebrow text-violet">{next.mode === "start" ? "Start watching" : next.mode === "continue" ? "Continue watching" : "You are all caught up"}</p>
              <p className="mt-0.5 truncate font-bold">S{next.season} E{next.episode.number} · {next.episode.title}</p>
              <p className="line-clamp-1 text-sm text-ink-soft">{next.mode === "caught-up" ? "Rewatch the latest episode or wait for the next one." : next.episode.description}</p>
            </div>
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setNotice({ season: next.season, ep: next.episode })}>
              <Icon name={next.mode === "caught-up" ? "replay" : "play"} size={14} />
              {next.mode === "caught-up" ? "Rewatch" : "Play"}
            </button>
            <button type="button" className="btn btn-glass btn-sm" onClick={() => jump(next.season, next.episode.number)}>
              View in list
            </button>
          </div>
        </div>
      )}

      {seasons > 1 && (
        <div role="tablist" aria-label="Seasons" className="no-scrollbar -mx-5 mb-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
          {Array.from({ length: seasons }, (_, i) => {
            const si = seasonInfo(item, i + 1);
            const on = season === i + 1;
            return (
              <button
                key={i}
                ref={(el) => {
                  if (tabs.current) tabs.current[i] = el;
                }}
                role="tab"
                id={`season-tab-${i + 1}`}
                aria-selected={on}
                aria-controls="season-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setSeason(i + 1)}
                onKeyDown={(e) => onTabKey(e, i)}
                className="chip h-11 px-5"
                data-active={on}
              >
                Season {i + 1}
                <span className="text-xs font-medium opacity-70">{si.available ? si.year : "Soon"}</span>
              </button>
            );
          })}
        </div>
      )}

      <div role="tabpanel" id="season-panel" aria-labelledby={seasons > 1 ? `season-tab-${season}` : "episodes-h"}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div className="min-w-0">
            <p className="text-sm text-ink-soft">{info.blurb}</p>
            <p className="mt-1 text-xs text-ink-mute">
              {info.episodes} episodes · {info.aired} aired · {shortDate(info.start)} to {shortDate(info.end)} {info.year}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {aired.length > 0 && (
              <div className="w-32" role="progressbar" aria-label="Season progress" aria-valuemin={0} aria-valuemax={aired.length} aria-valuenow={done}>
                <div className="mb-1 flex justify-between text-[0.7rem] font-bold text-ink-mute">
                  <span>Watched</span>
                  <span className="tabular-nums">{done}/{aired.length}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
                  <div className="h-full rounded-full bg-linear-to-r from-violet to-magenta transition-all duration-500" style={{ width: `${(done / aired.length) * 100}%` }} />
                </div>
              </div>
            )}
            <button
              type="button"
              className="chip h-10"
              disabled={aired.length === 0}
              onClick={() => watched.setMany(aired.map((e) => episodeKey(item.slug, season, e.number)), !allDone)}
            >
              <Icon name={allDone ? "x" : "check"} size={14} strokeWidth={2.4} />
              {allDone ? "Clear season" : "Mark season watched"}
            </button>
          </div>
        </div>

        <ol className="grid gap-2.5">
          {eps.map((ep) => (
            <EpisodeCard
              key={`${season}-${ep.number}`}
              item={item}
              season={season}
              ep={ep}
              watched={watched.has(season, ep.number)}
              onToggle={() => watched.toggle(season, ep.number)}
              onPlay={() => setNotice({ season, ep })}
            />
          ))}
        </ol>
      </div>

      <p className="mt-4 text-xs text-ink-mute">Episode titles and synopses are generated placeholder content. Watched progress is saved on this device.</p>

      <PlaybackNotice open={notice !== null} onClose={() => setNotice(null)} item={item} label={notice ? `S${notice.season} E${notice.ep.number} · ${notice.ep.title}` : undefined} />
    </section>
  );
}
