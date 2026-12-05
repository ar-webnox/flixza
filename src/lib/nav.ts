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
  { href: "/genres", label: "Genres", short: "Genres", icon: "grid" },
  { href: "/my-list", label: "My List", short: "My List", icon: "bookmark" },
];

export function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/movies") return pathname.startsWith("/movies") || pathname.startsWith("/movie/");
  if (href === "/tv") return pathname === "/tv" || pathname.startsWith("/tv/");
  return pathname === href || pathname.startsWith(href + "/");
}
