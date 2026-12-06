"use client";

import { useEffect, type RefObject } from "react";

/** Keeps a native <dialog> in sync with a controlled `open` flag (the dialog's own close event should call onClose). */
export function useDialogOpen(ref: RefObject<HTMLDialogElement | null>, open: boolean) {
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open, ref]);
}
