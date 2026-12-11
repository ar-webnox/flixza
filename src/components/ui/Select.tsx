"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "./Icon";
import { Popover } from "./Popover";

export interface SelectOption<T extends string | number> {
  value: T;
  label: string;
  hint?: string;
}

interface SelectProps<T extends string | number> {
  /** Short prefix shown in the trigger, e.g. "Sort". */
  label: string;
  value: T;
  options: Array<SelectOption<T>>;
  onChange: (value: T) => void;
  /** Highlight the trigger when a non-default value is chosen. */
  active?: boolean;
  icon?: IconName;
  align?: "left" | "right";
  className?: string;
  panelClassName?: string;
}

/** Listbox dropdown built on Popover. Arrow keys, Home and End move between options. */
export function Select<T extends string | number>({ label, value, options, onChange, active, icon, align = "left", className, panelClassName }: SelectProps<T>) {
  const list = useRef<HTMLUListElement>(null);
  const current = options.find((o) => o.value === value) ?? options[0];

  function onKeyDown(e: React.KeyboardEvent) {
    const items = Array.from(list.current?.querySelectorAll<HTMLButtonElement>('[role="option"]') ?? []);
    const i = items.indexOf(document.activeElement as HTMLButtonElement);
    const move = (n: number) => {
      e.preventDefault();
      items[(n + items.length) % items.length]?.focus();
    };
    if (e.key === "ArrowDown") move(i + 1);
    else if (e.key === "ArrowUp") move(i - 1);
    else if (e.key === "Home") move(0);
    else if (e.key === "End") move(items.length - 1);
  }

  return (
    <Popover
      label={`${label}: ${current.label}`}
      align={align}
      className={className}
      buttonClassName="chip h-10 w-full justify-between gap-2 pr-3"
      panelClassName={cn("w-64", panelClassName)}
      button={({ open }) => (
        <>
          {icon && <Icon name={icon} size={15} className="text-ink-mute" />}
          <span className="shrink-0 text-ink-mute">{label}</span>
          <span className={cn("min-w-0 flex-1 truncate text-left font-bold", active ? "text-accent" : "text-ink")}>{current.label}</span>
          <Icon name="chevronDown" size={14} className={cn("text-ink-mute transition-transform", open && "rotate-180")} />
        </>
      )}
    >
      {(close) => (
        <ul ref={list} role="listbox" aria-label={label} onKeyDown={onKeyDown} className="flex flex-col gap-0.5">
          {options.map((o) => {
            const selected = o.value === value;
            return (
              <li key={String(o.value)} role="none">
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(o.value);
                    close();
                  }}
                  className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition hover:bg-accent/10 focus-visible:bg-accent/10", selected ? "text-ink" : "text-ink-soft")}
                >
                  <span className="flex-1">
                    <span className="block font-semibold leading-tight">{o.label}</span>
                    {o.hint && <span className="block text-xs text-ink-mute">{o.hint}</span>}
                  </span>
                  {selected && <Icon name="check" size={16} className="text-accent-2" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </Popover>
  );
}
