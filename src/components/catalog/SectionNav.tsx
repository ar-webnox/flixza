import { Icon } from "@/components/ui/Icon";
import { SECTIONS } from "./DiscoverySections";

/** In-page jump links (plain anchors, so they work without JavaScript). */
export function SectionNav({ includeBrowse = true }: { includeBrowse?: boolean }) {
  return (
    <nav aria-label="Jump to section" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
      {SECTIONS.map((s) => (
        <a key={s.id} href={`#${s.id}`} className="chip">
          <Icon name={s.icon} size={15} />
          {s.label}
        </a>
      ))}
      {includeBrowse && (
        <a href="#browse" className="chip">
          <Icon name="filter" size={15} />
          Browse all
        </a>
      )}
    </nav>
  );
}
