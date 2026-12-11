"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

interface RailProps {
  id?: string;
  icon?: IconName;
  title: string;
  eyebrow?: string;
  href?: string;
  hrefLabel?: string;
  children: ReactNode;
  className?: string;
}

export function Rail({ id, icon, title, eyebrow, href, hrefLabel = "See all", children, className }: RailProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    measure();
    const el = scroller.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  const by = (dir: 1 | -1) => {
    const el = scroller.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <section id={id} className={cn("group/rail relative scroll-mt-36", className)} aria-label={title}>
      <div className="wrap mb-4 flex items-end justify-between gap-4 md:mb-5">
        <div>
          {eyebrow && (
            <p className="eyebrow mb-1.5 text-accent">
              {icon && <Icon name={icon} size={14} />}
              {eyebrow}
            </p>
          )}
          <h2 className="text-xl font-extrabold sm:text-2xl md:text-[1.7rem]">{title}</h2>
        </div>
        {href && (
          <Link href={href} className="group/link flex items-center gap-1.5 text-sm font-semibold text-ink-soft transition hover:text-ink">
            {hrefLabel}
            <Icon name="arrowRight" size={16} className="transition-transform group-hover/link:translate-x-1" />
          </Link>
        )}
      </div>

      <div className="relative">
        <div
          ref={scroller}
          onScroll={measure}
          tabIndex={-1}
          className="no-scrollbar flex snap-x snap-proximity gap-3.5 overflow-x-auto scroll-smooth rail-pad pb-6 pt-2 md:gap-5"
        >
          {children}
        </div>
        {(["start", "end"] as const).map((side) => {
          const hidden = side === "start" ? edge.start : edge.end;
          return (
            <button
              key={side}
              type="button"
              aria-label={side === "start" ? "Scroll left" : "Scroll right"}
              onClick={() => by(side === "start" ? -1 : 1)}
              tabIndex={hidden ? -1 : 0}
              className={cn(
                "glass absolute top-[38%] z-20 hidden size-12 -translate-y-1/2 place-items-center rounded-full text-ink transition duration-300 hover:border-accent hover:bg-accent hover:text-on-accent md:grid",
                side === "start" ? "left-3 xl:left-6" : "right-3 xl:right-6",
                hidden ? "pointer-events-none scale-75 opacity-0" : "opacity-0 group-hover/rail:opacity-100 focus-visible:opacity-100",
              )}
            >
              <Icon name={side === "start" ? "chevronLeft" : "chevronRight"} size={22} />
            </button>
          );
        })}
      </div>
    </section>
  );
}
