"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { GENRES } from "@/lib/catalog";
import { NAV, isActive } from "@/lib/nav";
import { useHydrated, useMyList } from "@/lib/myList";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { Popover } from "@/components/ui/Popover";
import { ThemeSegmented, ThemeSwitcher } from "@/components/ui/ThemeSwitcher";
import { SearchBox } from "./SearchBox";

function ListCount({ className }: { className?: string }) {
  const { ids } = useMyList();
  const hydrated = useHydrated();
  if (!hydrated || ids.length === 0) return null;
  return (
    <span className={cn("grid min-w-5 place-items-center rounded-full bg-magenta px-1.5 text-[0.65rem] font-bold leading-5 text-white", className)} aria-label={`${ids.length} saved`}>
      {ids.length}
    </span>
  );
}

function ProfileMenu() {
  return (
    <Popover
      label="Profile menu"
      buttonClassName="grid size-10 place-items-center rounded-full bg-linear-to-br from-violet to-magenta text-sm font-extrabold text-white shadow-[0_6px_18px_-6px_var(--violet)] transition hover:scale-105"
      button={() => <span aria-hidden="true">G</span>}
      panelClassName="w-64"
    >
      {(close) => (
        <div>
          <div className="px-3 pb-3 pt-2.5">
            <p className="text-sm font-bold">Guest viewer</p>
            <p className="mt-0.5 text-xs leading-snug text-ink-mute">Accounts and profiles arrive in a later step. Your list is saved on this device.</p>
          </div>
          <div className="border-t border-line pt-1.5">
            {[
              { href: "/my-list", label: "My List", icon: "bookmark" as const },
              { href: "/genres", label: "Browse genres", icon: "grid" as const },
              { href: "/search", label: "Search", icon: "search" as const },
            ].map((l) => (
              <Link key={l.href} href={l.href} onClick={close} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-soft transition hover:bg-violet/10 hover:text-ink">
                <Icon name={l.icon} size={17} />
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </Popover>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenu(false);
  }

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[background-color,backdrop-filter,border-color] duration-500",
          scrolled || menu ? "glass border-x-0 border-t-0" : "border-b border-transparent bg-linear-to-b from-bg/80 to-transparent",
        )}
      >
        <div className="wrap flex h-16 items-center gap-3 md:h-[4.5rem] md:gap-5">
          <Link href="/" aria-label="FLIXZA home" className="shrink-0">
            <Logo className="max-md:hidden" />
            <Logo compact className="md:hidden" />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="ml-2 hidden lg:block">
            <ul className="glass flex items-center gap-0.5 rounded-full p-1">
              {NAV.map((n) => {
                const active = isActive(pathname, n.href);
                return (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      aria-current={active ? "page" : undefined}
                      className={cn("relative flex h-9 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors", active ? "text-white" : "text-ink-soft hover:text-ink")}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-0 rounded-full bg-linear-to-r from-violet-deep via-violet to-magenta shadow-[0_6px_18px_-6px_var(--violet)]"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                      )}
                      <span className="relative z-1">{n.label}</span>
                      {n.href === "/my-list" && <ListCount className="relative z-1" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2.5">
            <SearchBox className="hidden w-60 md:block lg:w-64 xl:w-80" />
            <Link href="/search" aria-label="Search" className="glass grid size-10 place-items-center rounded-full text-ink-soft md:hidden">
              <Icon name="search" size={18} />
            </Link>
            <ThemeSwitcher />
            <div className="hidden lg:block"><ProfileMenu /></div>
            <button
              type="button"
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              onClick={() => setMenu((v) => !v)}
              className="glass grid size-10 place-items-center rounded-full text-ink-soft transition hover:text-ink lg:hidden"
            >
              <Icon name={menu ? "x" : "menu"} size={19} />
            </button>
          </div>
        </div>
      </header>

      {/* Tablet & phone menu */}
      <AnimatePresence>
        {menu && (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 overflow-y-auto bg-bg/90 pt-16 backdrop-blur-2xl md:pt-[4.5rem] lg:hidden"
          >
            <motion.div
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="wrap grid gap-8 pb-28 pt-6 md:grid-cols-2 md:gap-12 md:pt-10"
            >
              <nav aria-label="Menu">
                <p className="eyebrow mb-3">Explore</p>
                <ul className="grid gap-1.5">
                  {NAV.map((n) => {
                    const active = isActive(pathname, n.href);
                    return (
                      <li key={n.href}>
                        <Link
                          href={n.href}
                          aria-current={active ? "page" : undefined}
                          className={cn("flex items-center gap-4 rounded-2xl px-4 py-3.5 font-display text-2xl font-extrabold transition", active ? "bg-linear-to-r from-violet/20 to-magenta/10 text-ink" : "text-ink-soft hover:bg-violet/10 hover:text-ink")}
                        >
                          <span className={cn("grid size-10 place-items-center rounded-xl", active ? "bg-violet text-white" : "bg-surface-2")}>
                            <Icon name={n.icon} size={19} />
                          </span>
                          {n.label}
                          {n.href === "/my-list" && <ListCount />}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <div className="grid content-start gap-8">
                <div>
                  <p className="eyebrow mb-3">Genres</p>
                  <ul className="flex flex-wrap gap-2">
                    {GENRES.map((g) => (
                      <li key={g.slug}>
                        <Link href={`/genres/${g.slug}`} className="chip">{g.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="eyebrow mb-3">Appearance</p>
                  <ThemeSegmented />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
