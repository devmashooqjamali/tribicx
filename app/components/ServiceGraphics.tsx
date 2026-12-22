/*
  Illustrations for the service cards, one per service.
  Every graphic uses the same 420x350 frame anchored to the card's bottom-right
  corner and the same material: dark teal glass panels with a light edge, bright
  cyan accents, and a soft cyan light rising from the bottom.
  The light is a radial gradient rather than a blur filter, and each graphic has a
  single drop shadow, so they stay cheap to paint while the cards animate.
*/

type FrameProps = { id: string; children: React.ReactNode };

function Frame({ id, children }: FrameProps) {
  return (
    <svg viewBox="0 0 420 350" preserveAspectRatio="xMaxYMax meet" className="h-full w-full" aria-hidden="true">
      <defs>
        <filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#000" floodOpacity="0.7" />
        </filter>
        {/* Glass panel: lighter teal at the top, almost black at the bottom */}
        <linearGradient id={`${id}-panel`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f444b" />
          <stop offset="100%" stopColor="#061a1e" />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7ffcfd" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#3dfafc" stopOpacity="0.12" />
        </linearGradient>
        {/* Bright accent fill */}
        <linearGradient id={`${id}-accent`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7ffcfd" />
          <stop offset="100%" stopColor="#0b9aa4" />
        </linearGradient>
        <radialGradient id={`${id}-light`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#00e5f0" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#00e5f0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={250} cy={350} rx={230} ry={120} fill={`url(#${id}-light)`} />
      {children}
    </svg>
  );
}

/* Shared helpers for the panel material */
const panel = (id: string) => ({
  fill: `url(#${id}-panel)`,
  stroke: `url(#${id}-edge)`,
  strokeWidth: 1.2,
});
const line = "#3dfafc";

function Dots({ x, y }: { x: number; y: number }) {
  return (
    <g opacity={0.7}>
      <circle cx={x} cy={y} r={3.5} fill="#ff6b6b" />
      <circle cx={x + 12} cy={y} r={3.5} fill="#f2c879" />
      <circle cx={x + 24} cy={y} r={3.5} fill="#4ade80" />
    </g>
  );
}

/* 1. SaaS: a stack of product screens, the front one a live dashboard */
export function SaasGraphic() {
  const id = "g-saas";
  const bars = [38, 58, 46, 76, 64, 98, 86];
  return (
    <Frame id={id}>
      <rect x={196} y={36} width={280} height={190} rx={18} {...panel(id)} opacity={0.55} />
      <Dots x={216} y={56} />
      <rect x={146} y={86} width={290} height={200} rx={18} {...panel(id)} opacity={0.8} filter={`url(#${id}-shadow)`} />
      <polyline
        points="168,140 200,128 232,134 264,112 296,120 328,98 360,104 392,84"
        fill="none"
        stroke={line}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.7}
      />
      <g filter={`url(#${id}-shadow)`}>
        <rect x={92} y={150} width={300} height={210} rx={20} {...panel(id)} />
      </g>
      <Dots x={114} y={172} />
      <rect x={160} y={168} width={80} height={8} rx={4} fill="#fff" opacity={0.25} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={112 + i * 90} y={192} width={80} height={40} rx={9} fill={line} fillOpacity={0.08} stroke={line} strokeOpacity={0.25} />
          <rect x={122 + i * 90} y={202} width={34} height={5} rx={2.5} fill="#fff" opacity={0.35} />
          <rect x={122 + i * 90} y={214} width={52} height={9} rx={4.5} fill={i === 0 ? line : "#fff"} opacity={i === 0 ? 0.9 : 0.6} />
        </g>
      ))}
      {bars.map((h, i) => (
        <rect key={i} x={118 + i * 38} y={340 - h} width={22} height={h} rx={6} fill={`url(#${id}-accent)`} opacity={i === 5 ? 1 : 0.45} />
      ))}
    </Frame>
  );
}

/* 2. Web apps: a browser window with an app layout and a code panel in front */
export function WebAppGraphic() {
  const id = "g-web";
  return (
    <Frame id={id}>
      <g filter={`url(#${id}-shadow)`}>
        <rect x={86} y={36} width={360} height={340} rx={20} {...panel(id)} />
      </g>
      <path d="M86 56 a20 20 0 0 1 20 -20 h340 v36 h-360 z" fill="#000" opacity={0.25} />
      <Dots x={108} y={54} />
      <rect x={170} y={46} width={170} height={16} rx={8} fill="#fff" opacity={0.08} />
      {/* Sidebar */}
      <line x1={160} y1={72} x2={160} y2={376} stroke={line} strokeOpacity={0.12} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={102} y={92 + i * 24} width={i === 1 ? 44 : 40} height={8} rx={4} fill={i === 1 ? line : "#fff"} opacity={i === 1 ? 0.9 : 0.2} />
      ))}
      {/* Content */}
      <rect x={178} y={88} width={226} height={70} rx={12} fill={`url(#${id}-accent)`} opacity={0.85} />
      <rect x={194} y={106} width={96} height={9} rx={4.5} fill="#052226" opacity={0.75} />
      <rect x={194} y={124} width={64} height={6} rx={3} fill="#052226" opacity={0.45} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={178 + i * 78} y={172} width={68} height={56} rx={10} fill={line} fillOpacity={0.07} stroke={line} strokeOpacity={0.2} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={178} y={246 + i * 22} width={226} height={1} fill="#fff" opacity={0.08} />
          <rect x={178} y={232 + i * 22} width={90} height={6} rx={3} fill="#fff" opacity={0.25} />
          <rect x={360} y={232 + i * 22} width={44} height={6} rx={3} fill={line} opacity={0.45} />
        </g>
      ))}
      {/* Code panel */}
      <g filter={`url(#${id}-shadow)`}>
        <rect x={22} y={196} width={168} height={124} rx={16} fill="#04161a" stroke={`url(#${id}-edge)`} strokeWidth={1.2} />
      </g>
      <path d="M44 222 l-10 8 l10 8 M64 222 l10 8 l-10 8 M56 218 l-6 24" stroke={line} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {[
        [40, 60, line, 0.9],
        [52, 92, "#fff", 0.35],
        [52, 70, "#f2c879", 0.6],
        [40, 104, "#fff", 0.25],
        [52, 54, line, 0.55],
      ].map(([x, w, c, o], i) => (
        <rect key={i} x={x as number} y={256 + i * 12} width={w as number} height={6} rx={3} fill={c as string} opacity={o as number} />
      ))}
    </Frame>
  );
}

/* 3. Mobile apps: two phones, one tilted behind, with a notification in front */
export function MobileGraphic() {
  const id = "g-mobile";
  return (
    <Frame id={id}>
      <g transform="rotate(12 330 200)" opacity={0.75}>
        <rect x={262} y={30} width={150} height={300} rx={30} {...panel(id)} />
        <rect x={272} y={40} width={130} height={280} rx={22} fill="#04161a" />
        <rect x={286} y={70} width={100} height={60} rx={12} fill={line} fillOpacity={0.15} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={286} y={146 + i * 26} width={100} height={16} rx={8} fill="#fff" opacity={0.08} />
        ))}
      </g>
      <g filter={`url(#${id}-shadow)`}>
        <rect x={150} y={50} width={168} height={330} rx={34} {...panel(id)} />
      </g>
      <rect x={160} y={60} width={148} height={320} rx={26} fill="#04161a" />
      <rect x={210} y={70} width={48} height={12} rx={6} fill="#000" />
      <circle cx={184} cy={108} r={10} fill={line} opacity={0.3} />
      <rect x={200} y={102} width={60} height={6} rx={3} fill="#fff" opacity={0.5} />
      <rect x={200} y={112} width={40} height={5} rx={2.5} fill="#fff" opacity={0.25} />
      <rect x={172} y={132} width={124} height={74} rx={16} fill={`url(#${id}-accent)`} />
      <rect x={186} y={148} width={44} height={6} rx={3} fill="#052226" opacity={0.6} />
      <rect x={186} y={162} width={70} height={12} rx={6} fill="#052226" opacity={0.85} />
      <rect x={186} y={184} width={96} height={5} rx={2.5} fill="#052226" opacity={0.25} />
      <rect x={186} y={184} width={66} height={5} rx={2.5} fill="#052226" opacity={0.7} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={172} y={222 + i * 36} width={124} height={28} rx={10} fill="#fff" opacity={0.05} />
          <circle cx={188} cy={236 + i * 36} r={7} fill={line} opacity={0.35} />
          <rect x={202} y={232 + i * 36} width={60} height={5} rx={2.5} fill="#fff" opacity={0.45} />
          <rect x={202} y={241 + i * 36} width={40} height={4} rx={2} fill="#fff" opacity={0.2} />
        </g>
      ))}
      {/* Notification */}
      <g filter={`url(#${id}-shadow)`}>
        <rect x={40} y={150} width={150} height={52} rx={16} fill="#0b2a2e" stroke={`url(#${id}-edge)`} strokeWidth={1.2} />
      </g>
      <rect x={52} y={162} width={28} height={28} rx={9} fill={`url(#${id}-accent)`} />
      <rect x={90} y={167} width={70} height={6} rx={3} fill="#fff" opacity={0.7} />
      <rect x={90} y={179} width={86} height={5} rx={2.5} fill="#fff" opacity={0.3} />
    </Frame>
  );
}

/* 4. WordPress: a page built from blocks, with one block being dragged into place */
export function WordPressGraphic() {
  const id = "g-wp";
  return (
    <Frame id={id}>
      <g filter={`url(#${id}-shadow)`}>
        <rect x={120} y={34} width={290} height={340} rx={20} {...panel(id)} />
      </g>
      <rect x={140} y={54} width={250} height={22} rx={8} fill="#fff" opacity={0.06} />
      <rect x={150} y={62} width={36} height={6} rx={3} fill={line} opacity={0.8} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={300 + i * 28} y={62} width={20} height={6} rx={3} fill="#fff" opacity={0.25} />
      ))}
      <rect x={140} y={88} width={250} height={92} rx={14} fill={`url(#${id}-accent)`} opacity={0.85} />
      <rect x={158} y={110} width={120} height={11} rx={5.5} fill="#052226" opacity={0.75} />
      <rect x={158} y={130} width={84} height={6} rx={3} fill="#052226" opacity={0.45} />
      <rect x={158} y={148} width={58} height={18} rx={9} fill="#052226" opacity={0.8} />
      {/* Empty slot the dragged block will drop into */}
      <rect x={140} y={194} width={120} height={76} rx={12} fill="none" stroke={line} strokeOpacity={0.6} strokeDasharray="6 6" />
      <rect x={270} y={194} width={120} height={76} rx={12} fill={line} fillOpacity={0.07} stroke={line} strokeOpacity={0.2} />
      <rect x={284} y={212} width={60} height={6} rx={3} fill="#fff" opacity={0.4} />
      <rect x={284} y={224} width={86} height={5} rx={2.5} fill="#fff" opacity={0.2} />
      <rect x={284} y={234} width={70} height={5} rx={2.5} fill="#fff" opacity={0.2} />
      <rect x={140} y={284} width={250} height={56} rx={12} fill="#fff" opacity={0.04} />
      <circle cx={265} cy={312} r={14} fill="none" stroke={line} strokeOpacity={0.6} />
      <path d="M265 305 v14 M258 312 h14" stroke={line} strokeWidth={2} strokeLinecap="round" />
      {/* Dragged block and cursor */}
      <g transform="rotate(-7 110 210)" filter={`url(#${id}-shadow)`}>
        <rect x={40} y={176} width={140} height={80} rx={14} fill="#0e3d43" stroke={`url(#${id}-edge)`} strokeWidth={1.4} />
        <rect x={56} y={194} width={48} height={30} rx={7} fill={`url(#${id}-accent)`} opacity={0.8} />
        <rect x={112} y={196} width={52} height={6} rx={3} fill="#fff" opacity={0.5} />
        <rect x={112} y={208} width={40} height={5} rx={2.5} fill="#fff" opacity={0.25} />
        <rect x={56} y={234} width={108} height={5} rx={2.5} fill="#fff" opacity={0.2} />
      </g>
      <path d="M168 240 l0 30 l8 -8 l6 13 l6 -3 l-6 -12 l11 0 z" fill="#fff" stroke="#052226" strokeWidth={1.5} strokeLinejoin="round" />
    </Frame>
  );
}

/* 5. UI/UX in Figma: artboards, a selected button with handles, a pen path and swatches */
export function DesignGraphic() {
  const id = "g-design";
  const handles = [
    [118, 222],
    [262, 222],
    [118, 262],
    [262, 262],
  ];
  return (
    <Frame id={id}>
      <g filter={`url(#${id}-shadow)`}>
        <rect x={290} y={70} width={170} height={250} rx={16} {...panel(id)} opacity={0.85} />
        <rect x={100} y={40} width={176} height={290} rx={16} {...panel(id)} />
      </g>
      <rect x={100} y={24} width={60} height={8} rx={4} fill="#fff" opacity={0.3} />
      {/* Artboard 1 wireframe */}
      <rect x={116} y={58} width={144} height={84} rx={10} fill={line} fillOpacity={0.12} />
      <path d="M150 122 l22 -26 l16 18 l12 -12 l22 20 z" fill={line} opacity={0.35} />
      <rect x={116} y={156} width={110} height={10} rx={5} fill="#fff" opacity={0.6} />
      <rect x={116} y={174} width={140} height={6} rx={3} fill="#fff" opacity={0.25} />
      <rect x={116} y={186} width={120} height={6} rx={3} fill="#fff" opacity={0.25} />
      {/* Selected button */}
      <rect x={124} y={228} width={132} height={28} rx={14} fill={`url(#${id}-accent)`} />
      <rect x={160} y={239} width={60} height={6} rx={3} fill="#052226" opacity={0.75} />
      <rect x={118} y={222} width={144} height={40} fill="none" stroke={line} strokeWidth={1.2} />
      {handles.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x - 4} y={y - 4} width={8} height={8} fill="#fff" stroke={line} strokeWidth={1.2} />
      ))}
      <rect x={160} y={270} width={60} height={14} rx={4} fill={line} />
      <text x={190} y={280} textAnchor="middle" fontSize={8} fontWeight={600} fill="#052226" fontFamily="inherit">
        144 × 40
      </text>
      {/* Artboard 2 */}
      <rect x={306} y={90} width={140} height={22} rx={8} fill="#fff" opacity={0.08} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={306} y={124 + i * 46} width={140} height={36} rx={10} fill={line} fillOpacity={0.07} stroke={line} strokeOpacity={0.18} />
      ))}
      {/* Pen tool path */}
      <path d="M36 300 C 90 230, 150 340, 214 300 S 330 250, 380 300" fill="none" stroke={line} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={214} y1={300} x2={164} y2={330} stroke="#fff" strokeOpacity={0.5} strokeWidth={1} />
      <line x1={214} y1={300} x2={264} y2={270} stroke="#fff" strokeOpacity={0.5} strokeWidth={1} />
      <circle cx={164} cy={330} r={3.5} fill="#fff" />
      <circle cx={264} cy={270} r={3.5} fill="#fff" />
      {[
        [36, 300],
        [214, 300],
        [380, 300],
      ].map(([x, y]) => (
        <rect key={x} x={x - 5} y={y - 5} width={10} height={10} fill="#052226" stroke={line} strokeWidth={1.6} />
      ))}
      {/* Swatches */}
      {["#3dfafc", "#0d7a76", "#f2c879", "#ffffff"].map((c, i) => (
        <circle key={c} cx={36 + i * 26} cy={60} r={10} fill={c} stroke="#052226" strokeWidth={2} opacity={0.9} />
      ))}
    </Frame>
  );
}
