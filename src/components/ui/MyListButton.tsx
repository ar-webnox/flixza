"use client";

import { useMyList } from "@/lib/myList";
import { isStorageBlocked } from "@/lib/storage";
import { showToast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

interface Props {
  id: string;
  title: string;
  variant?: "full" | "glass" | "card";
  className?: string;
}

export function MyListButton({ id, title, variant = "glass", className }: Props) {
  const { has, toggle } = useMyList();
  const saved = has(id);
  const label = saved ? `Remove ${title} from My List` : `Add ${title} to My List`;

  function onClick() {
    toggle(id);
    const added = !saved;
    const kept = !isStorageBlocked();
    showToast(
      added ? (kept ? `Added ${title} to My List` : `Added ${title}. Your browser blocks storage, so it will not be kept.`) : `Removed ${title} from My List`,
      { label: "Undo", run: () => toggle(id) },
    );
  }

  if (variant === "card") {
    return (
      <button
        type="button"
        aria-pressed={saved}
        aria-label={label}
        title={saved ? "In My List" : "Add to My List"}
        onClick={onClick}
        className={cn(
          "relative z-10 grid size-9 place-items-center rounded-full border backdrop-blur-md transition duration-300 active:scale-90",
          saved
            ? "border-transparent bg-accent text-on-accent shadow-[0_0_18px_var(--accent)]"
            : "border-white/25 bg-black/45 text-white hover:border-white/60 hover:bg-black/65",
          className,
        )}
      >
        <Icon name={saved ? "check" : "plus"} size={17} strokeWidth={2.2} />
      </button>
    );
  }

  return (
    <button type="button" aria-pressed={saved} aria-label={label} onClick={onClick} className={cn("btn", variant === "glass" ? "btn-glass" : "btn-primary", className)}>
      <Icon name={saved ? "check" : "plus"} size={18} strokeWidth={2.2} />
      {saved ? "In My List" : "My List"}
    </button>
  );
}
