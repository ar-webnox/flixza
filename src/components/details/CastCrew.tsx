import Link from "next/link";
import type { Title } from "@/lib/catalog";
import { castOf, crewOf } from "@/lib/people";
import { Icon } from "@/components/ui/Icon";

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("");
}

/** Cast cards and key crew. Every name opens a search for that person. */
export function CastCrew({ item }: { item: Title }) {
  const cast = castOf(item);
  const crew = crewOf(item);
  return (
    <section id="cast" aria-labelledby="cast-h" className="scroll-mt-40">
      <h2 id="cast-h" className="mb-5 text-xl font-extrabold md:text-2xl">Cast &amp; crew</h2>

      <h3 className="eyebrow mb-3">{item.kind === "anime" ? "Voice cast" : "Cast"}</h3>
      <ul className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {cast.map((c, i) => (
          <li key={c.name}>
            <Link href={c.href} className="group flex h-full items-center gap-3.5 rounded-2xl border border-line bg-surface/60 p-3 transition hover:-translate-y-0.5 hover:border-violet/60 hover:bg-surface">
              <span
                className="grid size-12 shrink-0 place-items-center rounded-full text-sm font-extrabold text-white shadow-lg"
                style={{ background: `linear-gradient(${135 + i * 40}deg, ${item.palette[1]}, ${item.palette[0]})` }}
                aria-hidden="true"
              >
                {initials(c.name)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold leading-tight group-hover:text-violet">{c.name}</span>
                <span className="mt-0.5 block text-xs text-ink-mute">{c.role}</span>
              </span>
              <Icon name="arrowRight" size={15} className="shrink-0 text-ink-mute opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>

      <h3 className="eyebrow mb-3 mt-8">Key crew</h3>
      <dl className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
        {crew.map((c) => (
          <div key={c.role} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
            <dt className="text-sm text-ink-mute">{c.role}</dt>
            <dd className="text-right text-sm font-bold">
              <Link href={c.href} className="transition hover:text-violet">{c.name}</Link>
            </dd>
          </div>
        ))}
        {item.studio && (
          <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
            <dt className="text-sm text-ink-mute">Studio</dt>
            <dd className="text-right text-sm font-bold">
              <Link href={`/search?q=${encodeURIComponent(item.studio)}`} className="transition hover:text-violet">{item.studio}</Link>
            </dd>
          </div>
        )}
      </dl>
      <p className="mt-3 text-xs text-ink-mute">Only the first credit is catalogue data. Other crew names are generated placeholders.</p>
    </section>
  );
}
