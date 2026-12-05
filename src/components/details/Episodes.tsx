"use client";

import { useState } from "react";
import { episodeTitle, type Title } from "@/lib/catalog";
import { Icon } from "@/components/ui/Icon";

export function Episodes({ item }: { item: Title }) {
  const seasons = item.seasons ?? [];
  const [season, setSeason] = useState(seasons.length);
  const count = seasons[season - 1] ?? 0;
  const [p0, p1, p2] = item.palette;

  return (
    <section aria-labelledby="episodes-h">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 id="episodes-h" className="text-xl font-extrabold md:text-2xl">Episodes</h2>
        {seasons.length > 1 && (
          <div className="no-scrollbar flex gap-2 overflow-x-auto" role="group" aria-label="Choose season">
            {seasons.map((_, i) => (
              <button key={i} className="chip" aria-pressed={season === i + 1} onClick={() => setSeason(i + 1)}>Season {i + 1}</button>
            ))}
          </div>
        )}
      </div>
      <ol className="grid gap-2.5">
        {Array.from({ length: count }, (_, i) => {
          const n = i + 1;
          return (
            <li key={`${season}-${n}`} className="group flex items-center gap-4 rounded-2xl border border-line bg-surface/60 p-2.5 pr-4 transition hover:border-violet/60 hover:bg-surface sm:gap-5 sm:p-3">
              <div
                className="relative grid aspect-video w-28 shrink-0 place-items-center overflow-hidden rounded-xl sm:w-40"
                style={{ background: `linear-gradient(${120 + n * 17}deg, ${p0}, ${p1} 70%, ${p2})` }}
                aria-hidden="true"
              >
                <span className="font-display text-3xl font-extrabold text-white/25 sm:text-4xl">{String(n).padStart(2, "0")}</span>
                <span className="absolute inset-0 grid place-items-center bg-black/35 opacity-0 transition group-hover:opacity-100"><Icon name="play" size={22} className="text-white" /></span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold">
                  <span className="mr-2 text-ink-mute">{n}.</span>
                  {episodeTitle(item.slug, season, n)}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-sm text-ink-mute">
                  <Icon name="clock" size={14} />
                  {item.runtime} · S{season} E{n}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 text-xs text-ink-mute">Episode titles are generated placeholder content for the Step 01 demo.</p>
    </section>
  );
}
