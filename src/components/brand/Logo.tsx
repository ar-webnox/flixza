import { cn } from "@/lib/utils";

/** FLIXZA mark: an F whose middle arm is a half-moon, a projector lens mid-turn. */
export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" fill="var(--accent)" /><path d="M17 13h31v10H27v26H17z" fill="var(--on-accent)" /><path d="M31 28a11 11 0 0 1 0 22z" fill="var(--on-accent)" />
    </svg>
  );
}

const LETTERS: Array<[string, number]> = [["M14 6C7 4 5 9 5 16V46M0 22H15", 0], ["M0 4V46", 25], ["M0 22V46M0 10V11", 37], ["M0 22 20 46M20 22 0 46", 49], ["M0 22H19L0 46H20", 79], ["M21 34a10.5 12 0 1 0-21 0a10.5 12 0 1 0 21 0M21 22V46", 109]];

export function Wordmark({ height = 18, className }: { height?: number; className?: string }) {
  return (
    <svg height={height} viewBox="-4 0 138 50" className={className} style={{ width: "auto" }} role="img" aria-label="FLIXZA">
      <g fill="none" stroke="currentColor" strokeWidth="6">
        {LETTERS.map(([d, x]) => <path key={x} d={d} transform={`translate(${x} 0)`} />)}
      </g>
    </svg>
  );
}

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-ink", className)}>
      <LogoMark size={compact ? 30 : 34} />
      {!compact && <Wordmark height={22} />}
    </span>
  );
}
