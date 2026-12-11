"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

interface Props {
  title?: string;
  children?: ReactNode;
  onRetry?: () => void;
  /** Technical reference shown in small print (e.g. an error digest). */
  detail?: string;
  className?: string;
}

/** Something went wrong. Always offers a way forward: retry and/or go home. */
export function ErrorState({ title = "Something went wrong", children, onRetry, detail, className }: Props) {
  return (
    <div role="alert" className={cn("mx-auto flex max-w-lg flex-col items-center py-16 text-center", className)}>
      <div className="mb-5 grid size-16 place-items-center rounded-full bg-magenta/15 text-magenta">
        <Icon name="alert" size={28} />
      </div>
      <h2 className="text-2xl font-extrabold">{title}</h2>
      <p className="mt-2 text-ink-soft">{children ?? "That did not load as expected. Trying again usually fixes it."}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        {onRetry && (
          <button type="button" className="btn btn-primary" onClick={onRetry}>
            <Icon name="replay" size={18} />
            Try again
          </button>
        )}
        <Link href="/" className="btn btn-glass">
          <Icon name="home" size={18} />
          Back to home
        </Link>
      </div>
      {detail && <p className="mt-6 text-xs text-ink-mute">Reference: {detail}</p>}
    </div>
  );
}
