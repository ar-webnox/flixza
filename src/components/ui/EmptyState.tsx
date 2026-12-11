import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "./Icon";

interface Props {
  icon?: IconName;
  /** Custom artwork shown instead of the icon badge. */
  art?: ReactNode;
  title: string;
  children?: ReactNode;
  actions?: ReactNode;
  className?: string;
  /** Headings inside a page that already has an h2 may want h3. */
  as?: "h2" | "h3";
}

/** Friendly "nothing here yet" panel used across search, library and filters. */
export function EmptyState({ icon = "search", art, title, children, actions, className, as: H = "h3" }: Props) {
  return (
    <div className={cn("mx-auto flex max-w-md flex-col items-center py-14 text-center md:py-16", className)}>
      {art ?? (
        <div className="mb-5 grid size-16 place-items-center rounded-full bg-surface-2 text-ink-mute">
          <Icon name={icon} size={26} />
        </div>
      )}
      <H className="text-xl font-extrabold">{title}</H>
      {children && <div className="mt-2 text-ink-soft">{children}</div>}
      {actions && <div className="mt-6 flex flex-wrap justify-center gap-3">{actions}</div>}
    </div>
  );
}
