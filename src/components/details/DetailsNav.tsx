"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface DetailsNavItem {
  id: string;
  label: string;
}

/** Sticky in-page navigation with scroll-spy. Plain anchors, so it works without JavaScript too. */
export function DetailsNav({ items }: { items: DetailsNavItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      const line = window.innerHeight * 0.32;
      let current = items[0]?.id;
      for (const i of items) {
        const el = document.getElementById(i.id);
        if (el && el.getBoundingClientRect().top <= line) current = i.id;
      }
      // At the very bottom the last section may never reach the line, so hand it the highlight.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = items[items.length - 1]?.id;
      setActive(current);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <div className="sticky top-16 z-30 mt-2 md:top-[4.5rem]">
      <div className="wrap">
        <nav aria-label="On this page" className="glass no-scrollbar flex gap-1 overflow-x-auto rounded-full p-1">
          {items.map((i) => (
            <a
              key={i.id}
              href={`#${i.id}`}
              aria-current={active === i.id ? "location" : undefined}
              onClick={() => setActive(i.id)}
              className={cn("flex h-9 shrink-0 items-center rounded-full px-4 text-sm font-semibold transition", active === i.id ? "bg-linear-to-r from-violet-deep via-violet to-magenta text-white shadow-[0_6px_18px_-8px_var(--violet)]" : "text-ink-soft hover:text-ink")}
            >
              {i.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
