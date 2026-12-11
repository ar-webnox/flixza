import { cn } from "@/lib/utils";

/** FLIXZA monogram, drawn with the same letterforms as the wordmark. */
export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="15" fill="#4527c4"/><path d="M20 49V18.5H47" fill="none" stroke="#fff" strokeWidth="8"/><path d="M24 33.5H41" fill="none" stroke="#9fd0ff" strokeWidth="8"/>
    </svg>
  );
}

export function Wordmark({ height = 18, className }: { height?: number; className?: string }) {
  return (
    <svg height={height} viewBox="-1 0 183 40" className={className} style={{ width: "auto" }} fill="none" stroke="currentColor" strokeWidth="7" strokeMiterlimit="8" role="img" aria-label="FLIXZA">
      <path d="M3.5 40V3.5H24M3.5 20H21" transform="translate(0 0)" />
      <path d="M3.5 0V36.5H22" transform="translate(33 0)" />
      <path d="M3.5 0V40" transform="translate(62 0)" />
      <path d="M.4 -4 31.6 44M31.6 -4 .4 44" transform="translate(76 0)" />
      <path d="M1 3.5H25L3.5 36.5H27" transform="translate(115 0)" />
      <path d="M1 44 16 0 31 44M8 29H24" transform="translate(148 0)" />
    </svg>
  );
}

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-ink", className)}>
      {compact ? <LogoMark size={32} /> : <Wordmark height={19} />}
    </span>
  );
}
