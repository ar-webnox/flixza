"use client";

import { dismissToast, useToasts } from "@/lib/toast";
import { Icon } from "./Icon";

/** Renders transient messages (Added to My List, Undo...). Sits above the mobile tab bar. */
export function ToastHost() {
  const toasts = useToasts();
  return (
    <div
      role="region"
      aria-label="Notifications"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex flex-col items-center gap-2 px-4 md:bottom-6"
    >
      {toasts.map((t) => (
        <div key={t.id} role="status" className="glass-panel anim-up pointer-events-auto flex max-w-md items-center gap-3 rounded-2xl py-2.5 pl-4 pr-2.5 text-sm shadow-[0_24px_50px_-18px_rgb(0_0_0/0.6)]">
          <span className="min-w-0 flex-1 font-semibold">{t.message}</span>
          {t.actionLabel && (
            <button
              type="button"
              onClick={() => {
                t.onAction?.();
                dismissToast(t.id);
              }}
              className="shrink-0 rounded-full px-3 py-1.5 font-bold text-violet transition hover:bg-violet/15"
            >
              {t.actionLabel}
            </button>
          )}
          <button type="button" aria-label="Dismiss" onClick={() => dismissToast(t.id)} className="grid size-8 shrink-0 place-items-center rounded-full text-ink-mute transition hover:bg-surface-2 hover:text-ink">
            <Icon name="x" size={15} />
          </button>
        </div>
      ))}
    </div>
  );
}
