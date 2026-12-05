"use client";

import { setThemePref, useResolvedTheme, useThemePref, type ThemePref } from "@/lib/theme";
import { useHydrated } from "@/lib/myList";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "./Icon";
import { Popover } from "./Popover";

const OPTIONS: Array<{ value: ThemePref; label: string; icon: IconName; hint: string }> = [
  { value: "light", label: "Light", icon: "sun", hint: "Bright & airy" },
  { value: "dark", label: "Dark", icon: "moon", hint: "Cinematic" },
  { value: "system", label: "System", icon: "monitor", hint: "Match device" },
];

export function ThemeSwitcher({ className }: { className?: string }) {
  const pref = useThemePref();
  const resolved = useResolvedTheme();
  const hydrated = useHydrated();
  const current: IconName = !hydrated ? "monitor" : resolved === "light" ? "sun" : "moon";

  return (
    <Popover
      label="Change theme"
      className={className}
      buttonClassName="glass grid size-10 place-items-center rounded-full text-ink-soft transition hover:text-ink hover:border-violet"
      button={() => <Icon name={current} size={18} />}
      panelClassName="w-56"
    >
      {(close) => (
        <ul role="menu" className="flex flex-col gap-0.5">
          {OPTIONS.map((o) => {
            const active = hydrated && pref === o.value;
            return (
              <li key={o.value} role="none">
                <button
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    setThemePref(o.value);
                    close();
                  }}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition hover:bg-violet/10",
                    active ? "text-ink" : "text-ink-soft",
                  )}
                >
                  <span className={cn("grid size-8 place-items-center rounded-lg", active ? "bg-violet text-white" : "bg-surface-2")}>
                    <Icon name={o.icon} size={16} />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold leading-tight">{o.label}</span>
                    <span className="block text-xs text-ink-mute">{o.hint}</span>
                  </span>
                  {active && <Icon name="check" size={16} className="text-cyan" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </Popover>
  );
}

/** Inline three-way switch for the footer and mobile menu. */
export function ThemeSegmented({ className }: { className?: string }) {
  const pref = useThemePref();
  const hydrated = useHydrated();
  return (
    <div role="radiogroup" aria-label="Theme" className={cn("glass inline-flex rounded-full p-1", className)}>
      {OPTIONS.map((o) => {
        const active = hydrated && pref === o.value;
        return (
          <button
            key={o.value}
            role="radio"
            aria-checked={active}
            onClick={() => setThemePref(o.value)}
            className={cn(
              "flex h-9 items-center gap-2 rounded-full px-3.5 text-sm font-semibold transition",
              active ? "bg-linear-to-r from-violet-deep to-violet text-white shadow-[0_6px_16px_-6px_var(--violet)]" : "text-ink-soft hover:text-ink",
            )}
          >
            <Icon name={o.icon} size={15} />
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
