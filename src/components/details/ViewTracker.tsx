"use client";

import { useEffect } from "react";
import { recordView } from "@/lib/viewHistory";

/** Adds the title to "Recently viewed" when its page opens (if the viewer allows history). */
export function ViewTracker({ id }: { id: string }) {
  useEffect(() => {
    recordView(id);
  }, [id]);
  return null;
}
