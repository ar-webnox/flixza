import { formatDate, isRated, isUpcoming, type Title } from "@/lib/catalog";
import { daysUntil } from "@/lib/episodes";
import { demoScores } from "@/lib/ratings";
import { useSvgId } from "@/lib/useSvgId";
import { Icon } from "@/components/ui/Icon";

function ScoreRing({ score }: { score: number }) {
  const id = useSvgId();
  const r = 38;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative size-28 shrink-0" role="img" aria-label={`FLIXZA score ${score.toFixed(1)} out of 10`}>
      <svg viewBox="0 0 100 100" className="size-full -rotate-90">
        <defs>
          <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#8b5cff" />
            <stop offset="0.6" stopColor="#d946c0" />
            <stop offset="1" stopColor="#2dd4e8" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--line-strong)" strokeWidth="8" />
        <circle cx="50" cy="50" r={r} fill="none" stroke={`url(#${id}g)`} strokeWidth="8" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - score / 10)} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="font-display text-3xl font-extrabold leading-none">{score.toFixed(1)}</p>
          <p className="mt-1 text-[0.65rem] font-bold uppercase tracking-wider text-ink-mute">of 10</p>
        </div>
      </div>
    </div>
  );
}

function Bar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between text-sm">
        <span className="font-semibold text-ink-soft">{label}</span>
        <span className="font-bold tabular-nums">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-surface-2" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
        <div className="h-full rounded-full bg-linear-to-r from-violet to-magenta" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

/** Score ring with audience and critic bars or a premiere countdown for unreleased titles. */
export function RatingPanel({ item }: { item: Title }) {
  if (isUpcoming(item) || !isRated(item)) {
    const days = daysUntil(item.released);
    return (
      <div className="glass flex items-center gap-5 rounded-3xl p-5 sm:p-6">
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-cyan/15 text-cyan"><Icon name="calendar" size={28} /></span>
        <div>
          <p className="eyebrow text-cyan">Not rated yet</p>
          <p className="mt-1 text-xl font-extrabold">Premieres in {days} {days === 1 ? "day" : "days"}</p>
          <p className="text-sm text-ink-soft">{formatDate(item.released)}. Ratings open once it is released.</p>
        </div>
      </div>
    );
  }
  const d = demoScores(item);
  return (
    <div className="glass grid items-center gap-6 rounded-3xl p-5 sm:grid-cols-[auto_1fr] sm:p-6">
      <div className="flex items-center gap-5">
        <ScoreRing score={item.score} />
        <div className="sm:hidden">
          <p className="eyebrow">FLIXZA score</p>
          <p className="mt-1 text-sm text-ink-soft">Rated {item.maturity}</p>
        </div>
      </div>
      <div className="grid gap-4">
        <div className="hidden items-center justify-between sm:flex">
          <p className="eyebrow">FLIXZA score</p>
          <span className="rounded border border-line-strong px-1.5 py-0.5 text-xs font-bold">Rated {item.maturity}</span>
        </div>
        {d && (
          <>
            <Bar label="Audience" value={d.audience} />
            <Bar label="Critics" value={d.critics} />
          </>
        )}
        <p className="text-xs text-ink-mute">Demo scores generated for this fictional catalogue.</p>
      </div>
    </div>
  );
}
