import type { ReactNode } from "react";
import type { Title } from "@/lib/catalog";
import { kindLabel } from "@/lib/catalog";
import { hashString, mulberry32 } from "@/lib/utils";
import { useSvgId } from "@/lib/useSvgId";

/**
 * Original, procedurally generated key-art. Every title gets a unique composition from its
 * palette + motif – no third-party imagery is used anywhere in the project.
 */

/** Round generated coordinates so the inline SVG stays compact (16-digit floats triple its size). */
const n = (v: number) => Math.round(v * 10) / 10;
const o2 = (v: number) => Math.round(v * 100) / 100;

interface MotifProps {
  p: [string, string, string];
  id: string;
  rand: () => number;
}

function Stars({ rand, count = 26, p }: { rand: () => number; count?: number; p: MotifProps["p"] }) {
  const dots = Array.from({ length: count }, () => ({ x: n(rand() * 400), y: n(rand() * 330), r: n(0.5 + rand() * 1.5), o: o2(0.25 + rand() * 0.6) }));
  return (
    <g fill={p[2]}>
      {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} opacity={d.o} />)}
    </g>
  );
}

const MOTIFS: Record<Title["motif"], (m: MotifProps) => ReactNode> = {
  orbit: ({ p, id, rand }) => (
    <g>
      <Stars rand={rand} p={p} />
      <circle cx="200" cy="250" r="64" fill={`url(#${id}s)`} />
      <circle cx="184" cy="236" r="64" fill="#05040a" opacity="0.16" />
      <g fill="none" stroke={p[2]} transform="rotate(-18 200 250)">
        <ellipse cx="200" cy="250" rx="172" ry="52" strokeWidth="2.2" opacity="0.8" />
        <ellipse cx="200" cy="250" rx="216" ry="72" strokeWidth="1.4" opacity="0.4" />
        <ellipse cx="200" cy="250" rx="262" ry="96" strokeWidth="1" opacity="0.2" />
      </g>
      <circle cx="352" cy="206" r="8" fill={p[2]} />
      <circle cx="352" cy="206" r="18" fill={p[2]} opacity="0.2" />
    </g>
  ),
  city: ({ p, id, rand }) => {
    let x = -10;
    const blds: Array<{ x: number; w: number; y: number }> = [];
    while (x < 410) {
      const w = n(22 + rand() * 38);
      blds.push({ x: n(x), w, y: n(330 + rand() * 150 - (x > 120 && x < 290 ? 70 : 0)) });
      x += w + 2;
    }
    return (
      <g>
        <Stars rand={rand} count={18} p={p} />
        <circle cx="200" cy="300" r="104" fill={`url(#${id}s)`} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="90" y={262 + i * 14 + i * i * 1.2} width="220" height={2 + i * 1.5} fill={p[0]} opacity="0.85" />)}
        {blds.map((b, i) => (
          <g key={i} fill={p[2]}>
            <rect x={b.x} y={b.y} width={b.w} height={620 - b.y} fill="#05040a" opacity="0.94" />
            {Array.from({ length: Math.floor((620 - b.y) / 22) }, (_, r) =>
              rand() > 0.55 ? <rect key={r} x={n(b.x + 5 + rand() * (b.w - 14))} y={n(b.y + 8 + r * 22)} width="3" height="4" opacity={o2(0.4 + rand() * 0.5)} /> : null,
            )}
          </g>
        ))}
      </g>
    );
  },
  peaks: ({ p, id, rand }) => (
    <g>
      <Stars rand={rand} count={22} p={p} />
      <circle cx="262" cy="205" r="54" fill={`url(#${id}s)`} />
      <polygon points="-20,470 70,330 130,410 210,280 290,400 350,330 420,430 420,620 -20,620" fill={p[1]} opacity="0.55" />
      <polygon points="-20,520 60,400 120,470 200,350 280,470 340,410 420,500 420,620 -20,620" fill={p[0]} opacity="0.8" />
      <polygon points="-20,570 90,470 170,540 250,450 330,540 420,490 420,620 -20,620" fill="#05040a" opacity="0.92" />
    </g>
  ),
  wave: ({ p, id, rand }) => (
    <g>
      <Stars rand={rand} count={14} p={p} />
      <circle cx="200" cy="232" r="72" fill={`url(#${id}s)`} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const y = 290 + i * 38;
        return (
          <path
            key={i}
            d={`M-20 ${y} C 70 ${y - 34}, 130 ${y + 34}, 200 ${y} S 330 ${y - 34}, 420 ${y} L420 620 L-20 620Z`}
            fill={i % 2 ? p[0] : p[1]}
            opacity={0.35 + i * 0.11}
            stroke={p[2]}
            strokeOpacity={0.5 - i * 0.07}
            strokeWidth="1.5"
          />
        );
      })}
    </g>
  ),
  eclipse: ({ p, id, rand }) => (
    <g>
      <Stars rand={rand} p={p} />
      <circle cx="200" cy="250" r="150" fill={`url(#${id}g)`} />
      <circle cx="200" cy="250" r="104" fill="none" stroke={p[1]} strokeWidth="1.5" opacity="0.6" />
      <circle cx="200" cy="250" r="94" fill="none" stroke={p[2]} strokeWidth="3" opacity="0.95" />
      <circle cx="200" cy="250" r="92" fill="#05040a" />
      {Array.from({ length: 28 }, (_, i) => {
        const a = (i / 28) * Math.PI * 2;
        const r1 = 112 + rand() * 6, r2 = r1 + 10 + rand() * 38;
        return <line key={i} x1={n(200 + Math.cos(a) * r1)} y1={n(250 + Math.sin(a) * r1)} x2={n(200 + Math.cos(a) * r2)} y2={n(250 + Math.sin(a) * r2)} stroke={p[2]} strokeOpacity="0.45" strokeWidth="1.2" />;
      })}
    </g>
  ),
  grid: ({ p, id }) => (
    <g>
      <circle cx="200" cy="255" r="88" fill={`url(#${id}s)`} />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x="100" y={256 + i * 11 + i * i} width="200" height={1.5 + i * 1.3} fill={p[0]} />)}
      <rect x="-20" y="330" width="440" height="300" fill={p[0]} opacity="0.92" />
      <g stroke={p[2]} strokeOpacity="0.6" strokeWidth="1.2">
        {Array.from({ length: 9 }, (_, i) => {
          const y = n(330 + Math.pow(i / 8, 1.9) * 260);
          return <line key={i} x1="-20" y1={y} x2="420" y2={y} strokeOpacity={o2(0.25 + (i / 8) * 0.5)} />;
        })}
        {Array.from({ length: 17 }, (_, i) => <line key={i} x1="200" y1="330" x2={-300 + i * 75} y2="620" strokeOpacity="0.4" />)}
      </g>
      <line x1="-20" y1="330" x2="420" y2="330" stroke={p[2]} strokeWidth="2" />
    </g>
  ),
  bloom: ({ p, id, rand }) => (
    <g>
      <Stars rand={rand} count={16} p={p} />
      <circle cx="200" cy="260" r="140" fill={`url(#${id}g)`} opacity="0.8" />
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={i} cx="200" cy="184" rx="24" ry="88" transform={`rotate(${i * 30} 200 260)`} fill={`url(#${id}l)`} opacity={i % 2 ? 0.5 : 0.75} stroke={p[2]} strokeOpacity="0.35" strokeWidth="1" />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={i} cx="200" cy="216" rx="12" ry="44" transform={`rotate(${i * 45 + 22} 200 260)`} fill={p[2]} opacity="0.35" />
      ))}
      <circle cx="200" cy="260" r="18" fill={p[2]} />
      <circle cx="200" cy="260" r="34" fill={p[2]} opacity="0.2" />
    </g>
  ),
  blade: ({ p, id, rand }) => (
    <g>
      <Stars rand={rand} count={16} p={p} />
      <circle cx="210" cy="250" r="96" fill={`url(#${id}s)`} opacity="0.9" />
      <polygon points="-30,540 372,100 404,126 10,570" fill={`url(#${id}l)`} />
      <polygon points="30,590 330,250 346,264 50,600" fill={p[2]} opacity="0.7" />
      <polygon points="120,420 420,70 432,84 140,440" fill={p[1]} opacity="0.55" />
      {Array.from({ length: 14 }, (_, i) => {
        const t = rand();
        return <circle key={i} cx={n(60 + t * 300 + rand() * 30)} cy={n(520 - t * 400 + rand() * 40)} r={n(1 + rand() * 2.2)} fill={p[2]} opacity={o2(0.5 + rand() * 0.5)} />;
      })}
    </g>
  ),
};

function wrapTitle(title: string): string[] {
  const words = title.toUpperCase().split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if (cur && (cur + " " + w).length > 12) {
      lines.push(cur);
      cur = w;
    } else cur = cur ? cur + " " + w : w;
  }
  if (cur) lines.push(cur);
  return lines;
}

interface ArtworkProps {
  item: Pick<Title, "slug" | "title" | "palette" | "motif" | "kind" | "year">;
  variant?: "poster" | "backdrop";
  showTitle?: boolean;
  className?: string;
  preserveAspectRatio?: string;
}

export function Artwork({ item, variant = "poster", showTitle = true, className, preserveAspectRatio }: ArtworkProps) {
  const id = useSvgId();
  const p = item.palette;
  const rand = mulberry32(hashString(item.slug));
  const motif = MOTIFS[item.motif]({ p, id, rand });

  const defs = (
    <defs>
      <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={p[0]} />
        <stop offset="0.62" stopColor={p[1]} stopOpacity="0.5" />
        <stop offset="1" stopColor="#05040a" />
      </linearGradient>
      <radialGradient id={`${id}s`}>
        <stop offset="0" stopColor={p[2]} />
        <stop offset="0.55" stopColor={p[2]} stopOpacity="0.85" />
        <stop offset="1" stopColor={p[1]} />
      </radialGradient>
      <radialGradient id={`${id}g`}>
        <stop offset="0" stopColor={p[1]} stopOpacity="0.85" />
        <stop offset="1" stopColor={p[1]} stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}l`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={p[1]} />
        <stop offset="1" stopColor={p[2]} />
      </linearGradient>
      <linearGradient id={`${id}v`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.5" stopColor="#05040a" stopOpacity="0" />
        <stop offset="1" stopColor="#05040a" stopOpacity="0.88" />
      </linearGradient>
      <pattern id={`${id}n`} width="6" height="6" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="0.6" fill="#fff" opacity="0.08" />
        <circle cx="4" cy="4" r="0.5" fill="#000" opacity="0.12" />
      </pattern>
    </defs>
  );

  if (variant === "backdrop") {
    return (
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio={preserveAspectRatio ?? "xMidYMid slice"}
        className={className}
        role="img"
        aria-label={`${item.title} key art`}
      >
        {defs}
        <rect width="1600" height="900" fill={`url(#${id}b)`} />
        <circle cx="1260" cy="380" r="560" fill={`url(#${id}g)`} opacity="0.45" />
        <circle cx="260" cy="760" r="420" fill={`url(#${id}g)`} opacity="0.4" />
        <g transform="translate(860 -150) scale(2.15)">{motif}</g>
        <rect width="1600" height="900" fill={`url(#${id}n)`} />
      </svg>
    );
  }

  const lines = wrapTitle(item.title);
  const longest = Math.max(...lines.map((l) => l.length));
  const size = Math.max(26, Math.min(54, Math.floor(330 / (longest * 0.66))));
  const baseY = 562 - (lines.length - 1) * (size * 1.02);

  return (
    <svg
      viewBox="0 0 400 600"
      preserveAspectRatio={preserveAspectRatio ?? "xMidYMid slice"}
      className={className}
      role="img"
      aria-label={`${item.title} poster`}
    >
      {defs}
      <rect width="400" height="600" fill={p[0]} />
      <rect width="400" height="600" fill={`url(#${id}b)`} />
      {motif}
      <rect width="400" height="600" fill={`url(#${id}n)`} />
      {showTitle && (
        <>
          <rect y="300" width="400" height="300" fill={`url(#${id}v)`} />
          <g transform="translate(22 28)" opacity="0.92">
            <rect width="22" height="22" rx="6" fill="#fff" fillOpacity="0.14" />
            <path d="M7 16V6h8M7 11h5" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinejoin="round" />
            <text x="32" y="15.5" fill="#fff" fontSize="10.5" fontWeight="700" letterSpacing="2.4" style={{ fontFamily: "var(--font-sans)" }}>
              {kindLabel(item.kind).toUpperCase()}
            </text>
          </g>
          {lines.map((l, i) => (
            <text
              key={i}
              x="26"
              y={baseY + i * size * 1.02}
              fill="#fff"
              fontSize={size}
              fontWeight="800"
              letterSpacing="-0.5"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {l}
            </text>
          ))}
          <text x="26" y={baseY + (lines.length - 1) * size * 1.02 + 24} fill={p[2]} fontSize="11.5" fontWeight="700" letterSpacing="3" style={{ fontFamily: "var(--font-sans)" }}>
            {item.year}
          </text>
        </>
      )}
    </svg>
  );
}
