import { CATALOG } from "@/lib/catalog";
import { DEFAULT_FILTERS, PAGE_SIZE, applyFilters, type Filters } from "@/lib/discovery";
import { PosterCard } from "./PosterCard";

/**
 * Server-rendered stand-in shown while the Explorer reads the URL.
 * It renders the default first page, so there is no empty flash and the content is in the HTML.
 */
export function ExplorerFallback({ base = {}, id = "browse" }: { base?: Partial<Filters>; id?: string }) {
  const items = applyFilters(CATALOG, { ...DEFAULT_FILTERS, ...base }).slice(0, PAGE_SIZE);
  return (
    <section id={id} className="wrap scroll-mt-24" aria-label="Browse all titles" aria-busy="true">
      <div className="skeleton h-14 rounded-2xl" aria-hidden="true" />
      <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 md:grid-cols-4 md:gap-x-5 lg:grid-cols-5 xl:grid-cols-6">
        {items.map((t) => (
          <li key={t.id}><PosterCard item={t} fluid /></li>
        ))}
      </ul>
    </section>
  );
}
