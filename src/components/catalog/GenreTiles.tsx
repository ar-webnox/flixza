import Link from "next/link";
import { GENRES, byGenre } from "@/lib/catalog";
import { Icon } from "@/components/ui/Icon";

export function GenreTiles({ limit }: { limit?: number }) {
  const list = limit ? GENRES.slice(0, limit) : GENRES;
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
      {list.map((g, i) => (
        <li key={g.slug}>
          <Link
            href={`/genres/${g.slug}`}
            className="group relative flex aspect-[1.35] flex-col justify-between overflow-hidden rounded-2xl p-4 text-white shadow-[var(--shadow-card)] ring-1 ring-white/10 transition duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-glow)] md:p-5"
            style={{ background: `linear-gradient(135deg, ${g.colors[0]}, ${g.colors[1]})` }}
          >
            <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute -right-6 -top-6 size-36 opacity-25 transition duration-700 group-hover:rotate-12 group-hover:scale-110">
              {i % 3 === 0 && <circle cx="50" cy="50" r="38" fill="none" stroke="#fff" strokeWidth="6" />}
              {i % 3 === 1 && <path d="M50 8 92 80H8Z" fill="none" stroke="#fff" strokeWidth="6" strokeLinejoin="round" />}
              {i % 3 === 2 && <rect x="14" y="14" width="72" height="72" rx="18" fill="none" stroke="#fff" strokeWidth="6" />}
            </svg>
            <div className="absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent" />
            <span className="relative text-xs font-bold uppercase tracking-[0.16em] text-white/80">{byGenre(g.slug).length} titles</span>
            <span className="relative flex items-end justify-between gap-2">
              <span className="font-display text-xl font-extrabold leading-none md:text-2xl">{g.name}</span>
              <Icon name="arrowRight" size={18} className="shrink-0 -translate-x-1 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
