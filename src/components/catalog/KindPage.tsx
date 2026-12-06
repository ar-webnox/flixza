import { Suspense } from "react";
import { titlesById, type Kind } from "@/lib/catalog";
import { KIND_NOUN } from "@/lib/discovery";
import { DiscoverySections } from "./DiscoverySections";
import { Explorer } from "./Explorer";
import { ExplorerFallback } from "./ExplorerFallback";
import { PageHeader } from "./PageHeader";
import { SectionNav } from "./SectionNav";

interface Props {
  kind: Kind;
  eyebrow: string;
  title: string;
  description: string;
  artId: string;
}

/** Shared layout for Movies, TV Shows and Anime: editorial rails first, full filterable catalogue after. */
export function KindPage({ kind, eyebrow, title, description, artId }: Props) {
  const [art] = titlesById([artId]);
  const base = { type: kind } as const;
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} description={description} art={art}>
        <SectionNav />
      </PageHeader>
      <div className="flex flex-col gap-14 pb-4 md:gap-20">
        <DiscoverySections kind={kind} />
        <Suspense fallback={<ExplorerFallback base={base} />}>
          <Explorer base={base} lock={{ type: true }} heading={{ eyebrow: "Browse all", title: `Every ${KIND_NOUN[kind]} on FLIXZA` }} />
        </Suspense>
      </div>
    </>
  );
}
