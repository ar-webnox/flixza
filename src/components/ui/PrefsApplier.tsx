"use client";

import { useEffect } from "react";
import { usePrefs } from "@/lib/prefs";

/** Mirrors display preferences onto <html> so CSS can react (density, hover previews). */
export function PrefsApplier() {
  const { prefs } = usePrefs();
  useEffect(() => {
    const root = document.documentElement;
    if (prefs.density === "compact") root.dataset.density = "compact";
    else delete root.dataset.density;
    if (!prefs.hoverPreviews) root.dataset.previews = "off";
    else delete root.dataset.previews;
  }, [prefs.density, prefs.hoverPreviews]);
  return null;
}
