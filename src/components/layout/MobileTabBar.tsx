"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useHydrated, useMyList } from "@/lib/myList";
import { NAV, isActive } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";

const TABS = NAV.filter((n) => n.href !== "/genres");

/** Phone-only bottom navigation (thumb-reachable). Tablet and desktop use the top bar. */
export function MobileTabBar() {
  const pathname = usePathname();
  const saved = useMyList().ids.length;
  const hydrated = useHydrated();
  return (
    <nav aria-label="Quick navigation" className="fixed inset-x-3 bottom-3 z-40 md:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <ul className="glass grid grid-cols-6 rounded-[1.6rem] p-1.5 shadow-[0_20px_50px_-12px_rgb(0_0_0/0.6)]">
        {TABS.map((n) => {
          const active = isActive(pathname, n.href);
          return (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={cn("flex flex-col items-center gap-0.5 rounded-[1.15rem] py-2 text-[0.62rem] font-bold transition", active ? "bg-linear-to-b from-violet/25 to-magenta/10 text-ink" : "text-ink-mute")}
              >
                <span className="relative">
                  <Icon name={n.icon} size={21} className={active ? "text-violet" : undefined} strokeWidth={active ? 2.2 : 1.8} />
                  {n.href === "/my-list" && hydrated && saved > 0 && (
                    <span className="absolute -right-2.5 -top-1.5 grid min-w-4 place-items-center rounded-full bg-magenta px-1 text-[0.58rem] font-bold leading-4 text-white" aria-label={`${saved} saved`}>{saved}</span>
                  )}
                </span>
                {n.short}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
