"use client";

import { useState } from "react";
import { Icon } from "./Icon";

export function ShareButton({ title }: { title: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${title} · FLIXZA`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setState("copied");
    } catch (err) {
      if ((err as DOMException)?.name === "AbortError") return;
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2200);
  }

  return (
    <button type="button" onClick={share} className="btn btn-glass btn-icon" aria-label="Share" title="Share">
      <Icon name={state === "copied" ? "check" : "share"} size={18} />
      <span role="status" className="sr-only">
        {state === "copied" ? "Link copied" : state === "failed" ? "Could not copy link" : ""}
      </span>
    </button>
  );
}
