import type { Title } from "@/lib/catalog";
import { cn } from "@/lib/utils";

interface Props {
  item: Pick<Title, "slug" | "title" | "palette" | "motif" | "kind" | "year">;
  variant?: "poster" | "backdrop";
  showTitle?: boolean;
  className?: string;
  preserveAspectRatio?: string;
  priority?: boolean;
}

/** Key art as a lazy, cached image: one DOM node instead of hundreds of SVG shapes. */
export function Artwork({ item, variant = "poster", showTitle = true, className, preserveAspectRatio = "", priority }: Props) {
  const position = preserveAspectRatio.startsWith("xMax") ? "object-right" : preserveAspectRatio.includes("YMin") ? "object-top" : "object-center";
  return (
    <span className={cn("block overflow-hidden", className)}>
      <span className="relative block size-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/art/${item.slug}-${variant[0]}.svg`}
          alt={`${item.title} key art`}
          width={variant === "poster" ? 400 : 1600}
          height={variant === "poster" ? 600 : 900}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className={cn("size-full object-cover", position)}
        />
        {showTitle && variant === "poster" && (
          <span aria-hidden="true" className="art-title">{item.title}</span>
        )}
      </span>
    </span>
  );
}
