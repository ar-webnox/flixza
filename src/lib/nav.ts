import type { IconName } from "@/components/ui/Icon";

export interface NavItem {
  href: string;
  label: string;
  short: string;
  icon: IconName;
}

export const NAV: NavItem[] = [
  { href: "/", label: "Home", short: "Home", icon: "home" },
  { href: "/movies", label: "Movies", short: "Movies", icon: "film" },
  { href: "/tv", label: "TV Shows", short: "TV", icon: "tv" },
  { href: "/anime", label: "Anime", short: "Anime", icon: "sparkle" },
  { href: "/explore", label: "Explore", short: "Explore", icon: "compass" },
  { href: "/genres", label: "Genres", short: "Genres", icon: "grid" },
  { href: "/my-list", label: "My List", short: "My List", icon: "bookmark" },
];

/** Desktop pill: Explore and Genres live inside the Browse mega-menu instead. */
export const DESKTOP_NAV = NAV.filter((n) => n.href !== "/explore" && n.href !== "/genres");

export interface DiscoverLink {
  href: string;
  label: string;
  hint: string;
  icon: IconName;
}

/** Curated entry points into the Explore page. */
export const DISCOVER_LINKS: DiscoverLink[] = [
  { href: "/explore", label: "Explore everything", hint: "Every title, fully filterable", icon: "compass" },
  { href: "/explore?sort=trending", label: "Trending now", hint: "Rising fastest this week", icon: "flame" },
  { href: "/explore?sort=top", label: "Top rated", hint: "Highest scores first", icon: "trophy" },
  { href: "/explore?status=upcoming&sort=soonest", label: "Coming soon", hint: "Premieres on the calendar", icon: "calendar" },
  { href: "/explore?sort=added", label: "Recently added", hint: "Fresh to the catalogue", icon: "clock" },
];

export function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/movies") return pathname.startsWith("/movies") || pathname.startsWith("/movie/");
  if (href === "/tv") return pathname === "/tv" || pathname.startsWith("/tv/");
  return pathname === href || pathname.startsWith(href + "/");
}
