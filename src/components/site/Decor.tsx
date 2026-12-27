function burstPoints(spikes: number, outer: number, inner: number, c = 100) {
  const pts: string[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / spikes - Math.PI / 2;
    pts.push(`${(c + r * Math.cos(a)).toFixed(2)},${(c + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

const BURST = burstPoints(22, 98, 74);

/** Starburst echoing the sun in the V Chem Classes logo. */
export function Sunburst({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <polygon points={BURST} fill="currentColor" />
    </svg>
  );
}

function hex(cx: number, cy: number, r: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
}

const RING_OUTER = hex(60, 60, 44);

/** Benzene ring line drawing. */
export function Benzene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
      <polygon points={RING_OUTER} stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="60" cy="60" r="24" stroke="currentColor" strokeWidth="4" />
    </svg>
  );
}

const CHAIN_A = hex(40, 46, 26);
const CHAIN_B = hex(85.03, 46, 26);

/** Fused-ring skeletal structure used as a faint background detail. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 170 92" className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <polygon points={CHAIN_A} />
        <polygon points={CHAIN_B} />
        <path d="M107.55 59 L130 72 M130 72 L152 59 M130 72 L130 90" />
        <path d="M17.48 59 L4 67" />
      </g>
    </svg>
  );
}
