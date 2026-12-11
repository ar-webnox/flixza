"use client";

import { cn } from "@/lib/utils";

interface SwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  /** Id of the element that labels this switch. */
  labelledBy: string;
  describedBy?: string;
  disabled?: boolean;
}

/** Accessible on/off switch in the NEON PULSE style. */
export function Switch({ checked, onChange, labelledBy, describedBy, disabled }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-7 w-12 shrink-0 rounded-full border transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50",
        checked ? "border-transparent bg-linear-to-r from-violet-deep to-magenta shadow-[0_6px_18px_-8px_var(--violet)]" : "border-line-strong bg-surface-2",
      )}
    >
      <span className={cn("absolute top-0.5 size-[1.4rem] rounded-full bg-white shadow transition-all duration-300", checked ? "left-[1.35rem]" : "left-0.5")} />
    </button>
  );
}
