"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "./Icon";

interface Props {
  label: string;
  /** Shown during the confirmation window, e.g. "Clear all?". */
  confirmLabel?: string;
  icon?: IconName;
  onConfirm: () => void;
  disabled?: boolean;
  className?: string;
}

/** Two-step destructive action: the first click arms it, the second (within 4s) runs it. No window.confirm. */
export function ConfirmButton({ label, confirmLabel = "Tap again to confirm", icon = "trash", onConfirm, disabled, className }: Props) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!armed) return;
    const t = setTimeout(() => setArmed(false), 4000);
    return () => clearTimeout(t);
  }, [armed]);

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => {
        if (armed) {
          setArmed(false);
          onConfirm();
        } else setArmed(true);
      }}
      onBlur={() => setArmed(false)}
      className={cn("chip h-10", armed && "border-magenta bg-magenta/15 text-magenta", className)}
      aria-live="polite"
    >
      <Icon name={armed ? "alert" : icon} size={15} />
      {armed ? confirmLabel : label}
    </button>
  );
}
