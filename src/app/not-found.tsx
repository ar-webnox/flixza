import Link from "next/link";
import type { Metadata } from "next";
import { byPopular, CATALOG } from "@/lib/catalog";
import { PosterCard } from "@/components/catalog/PosterCard";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="relative isolate overflow-hidden pt-28 md:pt-40">
      <div aria-hidden="true" className="absolute left-1/2 top-24 -z-10 size-[34rem] -translate-x-1/2 rounded-full bg-linear-to-br from-accent/30 via-accent/15 to-accent-2/10 blur-3xl" />
      <div className="wrap text-center">
        <p className="eyebrow justify-center text-accent">Error 404</p>
        <h1 className="flicker mt-2 font-display text-[7.5rem] font-extrabold leading-none sm:text-[11rem] md:text-[15rem]">
          <span className="text-gradient">4</span>
          <span className="stroke-numeral inline-block align-baseline" style={{ WebkitTextStrokeWidth: 3 }}>0</span>
          <span className="text-gradient">4</span>
        </h1>
        <h2 className="mt-4 text-2xl font-extrabold md:text-4xl">This scene didn&apos;t make the final cut</h2>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">The page you were looking for has been moved, retired or never existed. Let&apos;s get you back to the good stuff.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary"><Icon name="home" size={18} />Back to home</Link>
          <Link href="/search" className="btn btn-glass"><Icon name="search" size={18} />Search</Link>
          <Link href="/genres" className="btn btn-glass"><Icon name="grid" size={18} />Genres</Link>
        </div>
      </div>
      <div className="wrap mt-20">
        <h2 className="mb-5 text-xl font-extrabold">While you&apos;re here</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {byPopular(CATALOG).slice(0, 6).map((t, i) => (
            <li key={t.id} className={i > 3 ? "hidden lg:block" : i > 2 ? "hidden md:block" : i > 1 ? "hidden sm:block" : ""}><PosterCard item={t} fluid /></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
