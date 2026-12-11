import type { ReactNode } from "react";
import type { Title } from "@/lib/catalog";
import { Artwork } from "@/components/ui/Artwork";

interface Props {
  eyebrow: string;
  title: string;
  description: string;
  art?: Title;
  children?: ReactNode;
}

/** Cinematic section banner used by Movies / TV / Anime / Genres / My List. */
export function PageHeader({ eyebrow, title, description, art, children }: Props) {
  return (
    <header className="relative isolate overflow-hidden pt-28 md:pt-36">
      {art && (
        <>
          <Artwork item={art} variant="backdrop" preserveAspectRatio="xMaxYMid slice" className="absolute inset-0 -z-20 size-full opacity-70" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-bg via-bg/80 to-bg/30" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-bg via-bg/75 to-transparent" />
        </>
      )}
      <div className="wrap pb-10 md:pb-14">
        <p className="eyebrow anim-up text-accent">{eyebrow}</p>
        <h1 className="anim-up d1 mt-3 text-5xl font-extrabold leading-none sm:text-6xl md:text-7xl">{title}</h1>
        <p className="anim-up d2 mt-4 max-w-xl text-base text-ink-soft md:text-lg">{description}</p>
        {children && <div className="anim-up d3 mt-7">{children}</div>}
      </div>
    </header>
  );
}
