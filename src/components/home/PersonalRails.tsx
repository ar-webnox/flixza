"use client";

import { titlesById } from "@/lib/catalog";
import { useMyList } from "@/lib/myList";
import { useRecent } from "@/lib/viewHistory";
import { PosterCard } from "@/components/catalog/PosterCard";
import { Rail } from "@/components/catalog/Rail";

/** Rails built from this device's history and list. Renders nothing until there is something to show. */
export function PersonalRails() {
  const recent = titlesById(useRecent().ids).slice(0, 14);
  const list = titlesById(useMyList().ids).slice(0, 14);
  return (
    <>
      {recent.length > 0 && (
        <Rail icon="history" title="Recently viewed" eyebrow="Jump back in" href="/my-list?tab=recent">
          {recent.map((t) => <PosterCard key={t.id} item={t} />)}
        </Rail>
      )}
      {list.length > 0 && (
        <Rail icon="bookmark" title="From your list" eyebrow="Saved for later" href="/my-list">
          {list.map((t) => <PosterCard key={t.id} item={t} />)}
        </Rail>
      )}
    </>
  );
}
