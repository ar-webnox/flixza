"use client";

import { useFavorites } from "@/lib/favorites";
import { isStorageBlocked } from "@/lib/storage";
import { showToast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

interface Props {
  id: string;
  title: string;
  variant?: "card" | "glass";
  className?: string;
}

/** Heart toggle for favorites. Labels avoid the "Add ..." prefix so they never collide with the watchlist button. */
export function FavoriteButton({ id, title, variant = "card", className }: Props) {
  const { has, toggle } = useFavorites();
  const on = has(id);
  const label = on ? `Unfavorite ${title}` : `Favorite ${title}`;

  function onClick() {
    toggle(id);
    const kept = !isStorageBlocked();
    showToast(on ? `Removed ${title} from favorites` : kept ? `Added ${title} to favorites` : `Favorited ${title}. Your browser blocks storage, so it will not be kept.`, {
      label: "Undo",
      run: () => toggle(id),
    });
  }

  if (variant === "glass") {
    return (
      <button type="button" aria-pressed={on} aria-label={label} title={on ? "Favorited" : "Favorite"} onClick={onClick} className={cn("btn btn-glass btn-icon", on && "border-accent/60 text-accent", className)}>
        <Icon name="heart" size={19} filled={on} />
      </button>
    );
  }
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={label}
      title={on ? "Favorited" : "Favorite"}
      onClick={onClick}
      className={cn(
        "relative z-10 grid size-9 place-items-center rounded-full border backdrop-blur-md transition duration-300 active:scale-90",
        on ? "border-transparent bg-accent text-on-accent shadow-[0_0_18px_var(--accent)]" : "border-white/25 bg-black/45 text-on-accent hover:border-white/60 hover:bg-black/65",
        className,
      )}
    >
      <Icon name="heart" size={16} filled={on} />
    </button>
  );
}
