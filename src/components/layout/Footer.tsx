import Link from "next/link";
import { GENRES } from "@/lib/catalog";
import { Logo } from "@/components/brand/Logo";
import { ThemeSegmented } from "@/components/ui/ThemeSwitcher";

const COLS: Array<{ title: string; links: Array<[string, string]> }> = [
  { title: "Browse", links: [["Explore", "/explore"], ["Movies", "/movies"], ["TV Shows", "/tv"], ["Anime", "/anime"], ["Genres", "/genres"]] },
  { title: "Discover", links: [["Trending now", "/explore?sort=trending"], ["Top rated", "/explore?sort=top"], ["Coming soon", "/explore?status=upcoming&sort=soonest"], ["Recently added", "/explore?sort=added"]] },
  { title: "Library", links: [["My List", "/my-list"], ["Favorites", "/my-list?tab=favorites"], ["Recently viewed", "/my-list?tab=recent"], ["Search", "/search"], ["Preferences", "/settings"]] },
  { title: "Genres", links: [...GENRES.slice(0, 4).map((g): [string, string] => [g.name, `/genres/${g.slug}`]), ["All genres", "/genres"]] },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-line pb-28 pt-14 md:mt-32 md:pb-12">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-violet to-transparent opacity-60" />
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-ink-soft">Discover what to watch next. Movies, series and anime – curated with a pulse.</p>
            <div className="mt-6"><ThemeSegmented /></div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {COLS.map((c) => (
              <div key={c.title}>
                <h2 className="eyebrow mb-4 font-sans!">{c.title}</h2>
                <ul className="grid gap-2.5">
                  {c.links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="text-sm font-medium text-ink-soft transition hover:text-violet">{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-ink-mute md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} FLIXZA · Step 01 interface foundation.</p>
          <p>All titles, cast, studios and artwork shown are fictional demo content. No video is streamed.</p>
        </div>
      </div>
    </footer>
  );
}
