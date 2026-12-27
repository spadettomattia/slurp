import { useId, type ReactNode } from 'react';

/**
 * Generic devices of the sample site, drawn as simple rounded vector shapes (no real models, no photos): each takes a
 * colour and derives its darker and lighter tones from it, like a product shown in one of its finishes. Decorative.
 */
export type Kind = 'smartphone' | 'computer' | 'monitor' | 'tablet' | 'audio' | 'wearable';

const mix = (hex: string, to: number, k: number) => {
  const n = hex.replace('#', '');
  const v = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16));
  const out = v.map((c) => Math.round(c + (to - c) * k));
  return `#${out.map((c) => c.toString(16).padStart(2, '0')).join('')}`;
};
const shade = (hex: string, k: number) => (k >= 0 ? mix(hex, 255, k) : mix(hex, 0, -k));

const GLASS = '#141418';

type Tones = { c: string; dark: string; light: string; screen: string };

const DEVICES: Record<Kind, (t: Tones) => ReactNode> = {
  smartphone: ({ c, dark, light, screen }) => (
    <>
      <rect x={34} y={8} width={52} height={104} rx={13} fill={c} />
      <rect x={38} y={12} width={44} height={96} rx={10} fill={screen} />
      <rect x={52} y={15} width={16} height={5} rx={2.5} fill={GLASS} />
      <rect x={40} y={26} width={22} height={22} rx={7} fill={light} opacity={0.5} />
      <rect x={40} y={52} width={40} height={4} rx={2} fill={dark} opacity={0.55} />
      <rect x={40} y={60} width={30} height={4} rx={2} fill={dark} opacity={0.4} />
    </>
  ),
  computer: ({ c, dark, light, screen }) => (
    <>
      <rect x={20} y={22} width={80} height={56} rx={6} fill={GLASS} />
      <rect x={23} y={25} width={74} height={50} rx={4} fill={screen} />
      <rect x={30} y={34} width={30} height={5} rx={2.5} fill={light} opacity={0.7} />
      <rect x={30} y={44} width={44} height={4} rx={2} fill={dark} opacity={0.5} />
      <path d="M8 82 H112 L106 92 Q105 94 102 94 H18 Q15 94 14 92 Z" fill={c} />
      <rect x={50} y={84} width={20} height={3} rx={1.5} fill={dark} />
    </>
  ),
  monitor: ({ c, dark, light, screen }) => (
    <>
      <rect x={10} y={16} width={100} height={62} rx={7} fill={GLASS} />
      <rect x={13} y={19} width={94} height={56} rx={5} fill={screen} />
      <circle cx={40} cy={40} r={10} fill={light} opacity={0.6} />
      <rect x={58} y={34} width={36} height={5} rx={2.5} fill={dark} opacity={0.5} />
      <rect x={58} y={44} width={26} height={4} rx={2} fill={dark} opacity={0.4} />
      <rect x={54} y={78} width={12} height={16} fill={c} />
      <rect x={36} y={92} width={48} height={7} rx={3.5} fill={dark} />
    </>
  ),
  tablet: ({ c, dark, light, screen }) => (
    <>
      <rect x={20} y={14} width={80} height={92} rx={11} fill={c} />
      <rect x={25} y={19} width={70} height={82} rx={7} fill={screen} />
      <circle cx={60} cy={16.5} r={1.4} fill={GLASS} />
      <rect x={32} y={30} width={56} height={30} rx={6} fill={light} opacity={0.45} />
      <rect x={32} y={68} width={40} height={4} rx={2} fill={dark} opacity={0.5} />
      <rect x={32} y={77} width={30} height={4} rx={2} fill={dark} opacity={0.4} />
    </>
  ),
  audio: ({ c, dark, light }) => (
    <>
      <path
        d="M26 66 V58 A34 34 0 0 1 94 58 V66"
        fill="none"
        stroke={c}
        strokeWidth={8}
        strokeLinecap="round"
      />
      <rect x={16} y={58} width={22} height={40} rx={11} fill={c} />
      <rect x={82} y={58} width={22} height={40} rx={11} fill={c} />
      <rect x={30} y={64} width={10} height={28} rx={5} fill={dark} />
      <rect x={80} y={64} width={10} height={28} rx={5} fill={dark} />
      <rect x={20} y={64} width={6} height={14} rx={3} fill={light} opacity={0.7} />
    </>
  ),
  wearable: ({ c, dark, light, screen }) => (
    <>
      <rect x={44} y={4} width={32} height={34} rx={8} fill={dark} />
      <rect x={44} y={82} width={32} height={34} rx={8} fill={dark} />
      <rect x={30} y={30} width={60} height={60} rx={18} fill={c} />
      <rect x={35} y={35} width={50} height={50} rx={14} fill={GLASS} />
      <rect x={38} y={38} width={44} height={44} rx={12} fill={screen} />
      <path
        d="M60 50 V62 L68 66"
        fill="none"
        stroke={light}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <rect x={90} y={52} width={4} height={14} rx={2} fill={dark} />
    </>
  ),
};

export function DeviceArt({
  kind,
  color,
  className,
}: {
  kind: Kind;
  color: string;
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const tones: Tones = {
    c: color,
    dark: shade(color, -0.32),
    light: shade(color, 0.28),
    screen: `url(#screen-${uid})`,
  };
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block', filter: 'drop-shadow(0 14px 16px rgb(0 0 0 / 0.22))' }}
    >
      <defs>
        <linearGradient id={`screen-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={shade(color, 0.25)} />
          <stop offset="0.55" stopColor={color} />
          <stop offset="1" stopColor={shade(color, -0.45)} />
        </linearGradient>
      </defs>
      {DEVICES[kind](tones)}
    </svg>
  );
}
