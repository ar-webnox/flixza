import { useSvgId } from "@/lib/useSvgId";
import { cn } from "@/lib/utils";

/**
 * FLIXZA mark: a geometric "F" whose middle arm is a play button.
 * Tile = violet → magenta, play = controlled cyan.
 */
export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  const id = useSvgId();
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}t`} x1="6" y1="2" x2="60" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8b5cff" />
          <stop offset="0.55" stopColor="#6d3bf0" />
          <stop offset="1" stopColor="#d946c0" />
        </linearGradient>
        <linearGradient id={`${id}p`} x1="31" y1="28" x2="48" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8ff3ff" />
          <stop offset="1" stopColor="#2dd4e8" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${id}t)`} />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="15.25" fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="1.5" />
      <path d="M19 49V15h27" fill="none" stroke="#fff" strokeWidth="9" strokeLinejoin="round" />
      <path d="M31.5 28.5 47 36 31.5 43.5Z" fill={`url(#${id}p)`} stroke={`url(#${id}p)`} strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

const LETTERS: Array<{ d: string; x: number; accent?: boolean; cap?: "butt" | "square" }> = [
  { d: "M0 46V0H22M0 20H16", x: 0 },
  { d: "M0 -6V40H22", x: 36 },
  { d: "M0 -6V46", x: 72 },
  { d: "M-3.9 -6 29.9 46M29.9 -6-3.9 46", x: 86, accent: true },
  { d: "M-3 0H24L0 40H27", x: 128 },
  { d: "M-1.95 46 14.95 -6M11.05 -6 28 46M4.2 27H21.8", x: 166 },
];

/** Geometric stroke wordmark – font-independent, follows currentColor. */
export function Wordmark({ height = 18, className }: { height?: number; className?: string }) {
  const id = useSvgId();
  return (
    <svg
      height={height}
      viewBox="-6 -5 208 54"
      className={className}
      style={{ width: "auto", aspectRatio: "208 / 54" }}
      role="img"
      aria-label="FLIXZA"
    >
      <defs>
        <clipPath id={`${id}c`}><rect x="-12" y="-3" width="230" height="46" /></clipPath>
        <linearGradient id={`${id}x`} x1="-4" y1="0" x2="30" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--violet)" />
          <stop offset="1" stopColor="var(--magenta)" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id}c)`} fill="none" strokeWidth="6" strokeLinejoin="miter" strokeMiterlimit="8">
        {LETTERS.map((l, i) => (
          <path
            key={i}
            d={l.d}
            transform={`translate(${l.x} 0)`}
            stroke={l.accent ? `url(#${id}x)` : "currentColor"}
          />
        ))}
      </g>
    </svg>
  );
}

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-ink", className)}>
      <LogoMark size={compact ? 32 : 36} className="drop-shadow-[0_6px_14px_rgb(139_92_255/0.45)]" />
      {!compact && <Wordmark height={17} />}
    </span>
  );
}
