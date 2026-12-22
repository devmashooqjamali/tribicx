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

/* SaaS: a stack of product screens, the front one a live dashboard */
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

/* AI agents: a glowing agent core wired to the tools it works with */
export function AiGraphic() {
  const id = "g-ai";
  const cx = 262;
  const cy = 186;
  const star = (x: number, y: number, s: number) =>
    `M ${x} ${y - s} Q ${x} ${y} ${x + s} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s} ${y} Q ${x} ${y} ${x} ${y - s} Z`;
  const nodes = [
    { x: 112, y: 70, kind: "chat" },
    { x: 340, y: 50, kind: "mail" },
    { x: 104, y: 262, kind: "data" },
    { x: 342, y: 258, kind: "calendar" },
  ] as const;
  return (
    <Frame id={id}>
      {/* Wires */}
      {nodes.map((n) => (
        <path
          key={n.kind}
          d={`M ${cx} ${cy} Q ${(cx + n.x + 32) / 2} ${n.y + 32} ${n.x + 32} ${n.y + 32}`}
          fill="none"
          stroke={line}
          strokeOpacity={0.45}
          strokeWidth={1.5}
          strokeDasharray="5 6"
        />
      ))}
      {/* Rings around the core */}
      <circle cx={cx} cy={cy} r={96} fill="none" stroke={line} strokeOpacity={0.12} />
      <circle cx={cx} cy={cy} r={70} fill="none" stroke={line} strokeOpacity={0.25} />
      <g filter={`url(#${id}-shadow)`}>
        <circle cx={cx} cy={cy} r={48} fill={`url(#${id}-accent)`} />
      </g>
      <circle cx={cx - 14} cy={cy - 16} r={16} fill="#fff" opacity={0.25} />
      <path d={star(cx, cy, 24)} fill="#052226" />
      <path d={star(cx + 24, cy - 22, 8)} fill="#052226" opacity={0.7} />
      {/* Tool nodes */}
      {nodes.map((n) => (
        <g key={n.kind}>
          <g filter={`url(#${id}-shadow)`}>
            <rect x={n.x} y={n.y} width={64} height={64} rx={18} {...panel(id)} />
          </g>
          {n.kind === "chat" && (
            <path
              d={`M ${n.x + 18} ${n.y + 20} h28 a4 4 0 0 1 4 4 v14 a4 4 0 0 1 -4 4 h-16 l-8 7 v-7 h-4 a4 4 0 0 1 -4 -4 v-14 a4 4 0 0 1 4 -4 z`}
              fill="none"
              stroke={line}
              strokeWidth={2}
              strokeLinejoin="round"
            />
          )}
          {n.kind === "mail" && (
            <g fill="none" stroke={line} strokeWidth={2} strokeLinejoin="round">
              <rect x={n.x + 16} y={n.y + 20} width={32} height={24} rx={4} />
              <path d={`M ${n.x + 17} ${n.y + 22} l15 11 l15 -11`} />
            </g>
          )}
          {n.kind === "data" && (
            <g fill="none" stroke={line} strokeWidth={2}>
              <ellipse cx={n.x + 32} cy={n.y + 21} rx={14} ry={5} />
              <path d={`M ${n.x + 18} ${n.y + 21} v20 a14 5 0 0 0 28 0 v-20 M ${n.x + 18} ${n.y + 31} a14 5 0 0 0 28 0`} />
            </g>
          )}
          {n.kind === "calendar" && (
            <g fill="none" stroke={line} strokeWidth={2} strokeLinejoin="round">
              <rect x={n.x + 16} y={n.y + 18} width={32} height={30} rx={5} />
              <path d={`M ${n.x + 16} ${n.y + 27} h32 M ${n.x + 24} ${n.y + 14} v8 M ${n.x + 40} ${n.y + 14} v8`} />
              <rect x={n.x + 34} y={n.y + 34} width={7} height={7} rx={1.5} fill={line} stroke="none" />
            </g>
          )}
        </g>
      ))}
      {/* Status pill */}
      <rect x={198} y={292} width={128} height={30} rx={15} fill="#0b2a2e" stroke={`url(#${id}-edge)`} strokeWidth={1.2} />
      <circle cx={216} cy={307} r={5} fill="#4ade80" />
      <text x={228} y={311} fontSize={11} fontWeight={600} fill="#ffffff" fillOpacity={0.85} fontFamily="inherit">
        Agent running
      </text>
    </Frame>
  );
}

/* Digital marketing: a funnel, a social ad and a growth metric */
export function MarketingGraphic() {
  const id = "g-mkt";
  const levels = [
    { y: 52, top: 230, bottom: 188 },
    { y: 128, top: 176, bottom: 134 },
    { y: 204, top: 122, bottom: 80 },
  ];
  const fx = 300;
  return (
    <Frame id={id}>
      {/* Funnel */}
      {levels.map((l, i) => (
        <g key={i} filter={`url(#${id}-shadow)`}>
          <path
            d={`M ${fx - l.top / 2} ${l.y} H ${fx + l.top / 2} L ${fx + l.bottom / 2} ${l.y + 64} H ${fx - l.bottom / 2} Z`}
            fill={i === 2 ? `url(#${id}-accent)` : `url(#${id}-panel)`}
            stroke={`url(#${id}-edge)`}
            strokeWidth={1.2}
            strokeLinejoin="round"
          />
        </g>
      ))}
      {["Visitors", "Leads"].map((t, i) => (
        <text key={t} x={fx} y={levels[i].y + 37} textAnchor="middle" fontSize={12} fontWeight={600} fill="#ffffff" fillOpacity={0.75} fontFamily="inherit">
          {t}
        </text>
      ))}
      <text x={fx} y={levels[2].y + 37} textAnchor="middle" fontSize={12} fontWeight={700} fill="#052226" fontFamily="inherit">
        Sales
      </text>

      {/* Growth metric */}
      <g filter={`url(#${id}-shadow)`}>
        <rect x={30} y={58} width={150} height={64} rx={16} fill="#0b2a2e" stroke={`url(#${id}-edge)`} strokeWidth={1.2} />
      </g>
      <text x={46} y={82} fontSize={10} fill="#ffffff" fillOpacity={0.5} fontFamily="inherit">
        Revenue from ads
      </text>
      <text x={46} y={106} fontSize={20} fontWeight={700} fill="#ffffff" fontFamily="inherit">
        +38%
      </text>
      <polyline points="112,108 128,98 140,102 162,82" fill="none" stroke={line} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M154 80 h9 v9" fill="none" stroke={line} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />

      {/* Social ad */}
      <g filter={`url(#${id}-shadow)`}>
        <rect x={40} y={146} width={150} height={186} rx={18} {...panel(id)} />
      </g>
      <circle cx={60} cy={166} r={8} fill={line} opacity={0.5} />
      <rect x={74} y={160} width={50} height={5} rx={2.5} fill="#fff" opacity={0.5} />
      <rect x={74} y={169} width={30} height={4} rx={2} fill="#fff" opacity={0.25} />
      <rect x={52} y={184} width={126} height={86} rx={10} fill={line} fillOpacity={0.12} />
      <circle cx={115} cy={227} r={22} fill={`url(#${id}-accent)`} opacity={0.85} />
      <rect x={52} y={276} width={126} height={20} rx={6} fill={`url(#${id}-accent)`} />
      <rect x={64} y={283} width={56} height={6} rx={3} fill="#052226" opacity={0.75} />
      <path
        d="M60 316 c-6 -6 -10 -10 -10 -14 a5 5 0 0 1 10 -2 a5 5 0 0 1 10 2 c0 4 -4 8 -10 14 z"
        fill="#ff6b6b"
      />
      <rect x={78} y={306} width={44} height={6} rx={3} fill="#fff" opacity={0.4} />
    </Frame>
  );
}

/* CRM: a sales pipeline board, a deal being moved and a contact card in front */
export function CrmGraphic() {
  const id = "g-crm";
  const cols = [
    { x: 128, label: "Lead", cards: 3 },
    { x: 226, label: "Proposal", cards: 2 },
    { x: 324, label: "Won", cards: 1 },
  ];
  return (
    <Frame id={id}>
      <g filter={`url(#${id}-shadow)`}>
        <rect x={110} y={34} width={330} height={330} rx={20} {...panel(id)} />
      </g>
      <text x={130} y={64} fontSize={12} fontWeight={600} fill="#ffffff" fillOpacity={0.85} fontFamily="inherit">
        Sales pipeline
      </text>
      {cols.map((c) => (
        <g key={c.label}>
          <text x={c.x} y={92} fontSize={9} fontWeight={600} fill="#ffffff" fillOpacity={0.5} fontFamily="inherit">
            {c.label.toUpperCase()}
          </text>
          {Array.from({ length: c.cards }).map((_, i) => {
            const won = c.label === "Won";
            return (
              <g key={i}>
                <rect
                  x={c.x}
                  y={102 + i * 54}
                  width={88}
                  height={44}
                  rx={10}
                  fill={won ? `url(#${id}-accent)` : "#ffffff"}
                  fillOpacity={won ? 1 : 0.05}
                  stroke={line}
                  strokeOpacity={won ? 0 : 0.15}
                />
                <circle cx={c.x + 15} cy={116 + i * 54} r={6} fill={won ? "#052226" : line} opacity={won ? 0.6 : 0.4} />
                <rect x={c.x + 27} y={112 + i * 54} width={48} height={5} rx={2.5} fill={won ? "#052226" : "#fff"} opacity={won ? 0.7 : 0.45} />
                <rect x={c.x + 10} y={130 + i * 54} width={40} height={5} rx={2.5} fill={won ? "#052226" : "#fff"} opacity={won ? 0.45 : 0.2} />
              </g>
            );
          })}
        </g>
      ))}
      {/* Deal being dragged to the next stage */}
      <g transform="rotate(-6 236 262)" filter={`url(#${id}-shadow)`}>
        <rect x={192} y={238} width={96} height={48} rx={10} fill="#0e3d43" stroke={`url(#${id}-edge)`} strokeWidth={1.4} />
        <circle cx={208} cy={254} r={6} fill={line} opacity={0.6} />
        <rect x={220} y={250} width={52} height={5} rx={2.5} fill="#fff" opacity={0.6} />
        <text x={202} y={277} fontSize={10} fontWeight={700} fill={line} fontFamily="inherit">
          $8,400
        </text>
      </g>
      <path d="M276 276 l0 26 l7 -7 l5 11 l5 -2 l-5 -11 l10 0 z" fill="#fff" stroke="#052226" strokeWidth={1.5} strokeLinejoin="round" />
      {/* Contact card */}
      <g filter={`url(#${id}-shadow)`}>
        <rect x={20} y={176} width={150} height={132} rx={16} fill="#0b2a2e" stroke={`url(#${id}-edge)`} strokeWidth={1.2} />
      </g>
      <circle cx={46} cy={204} r={14} fill={`url(#${id}-accent)`} />
      <rect x={68} y={196} width={64} height={6} rx={3} fill="#fff" opacity={0.75} />
      <rect x={68} y={208} width={44} height={5} rx={2.5} fill="#fff" opacity={0.3} />
      <rect x={34} y={232} width={44} height={14} rx={7} fill={line} fillOpacity={0.15} />
      <rect x={84} y={232} width={52} height={14} rx={7} fill="#f2c879" fillOpacity={0.18} />
      <rect x={34} y={258} width={122} height={1} fill="#fff" opacity={0.1} />
      <rect x={34} y={272} width={122} height={24} rx={8} fill={`url(#${id}-accent)`} />
      <text x={95} y={288} textAnchor="middle" fontSize={10} fontWeight={700} fill="#052226" fontFamily="inherit">
        Follow up today
      </text>
    </Frame>
  );
}

/* ERP: one operations panel with its modules, and a stock alert in front */
export function ErpGraphic() {
  const id = "g-erp";
  const tiles = [
    { x: 116, y: 84, label: "Inventory", value: "1,248 items", hot: true },
    { x: 248, y: 84, label: "Purchasing", value: "18 open POs" },
    { x: 116, y: 184, label: "HR", value: "42 staff" },
    { x: 248, y: 184, label: "Finance", value: "$84.2k" },
  ];
  const icon = (label: string, x: number, y: number, color: string) => {
    const s = { fill: "none", stroke: color, strokeWidth: 2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
    switch (label) {
      case "Inventory":
        return <path d={`M ${x} ${y + 5} l10 -5 l10 5 v11 l-10 5 l-10 -5 z M ${x} ${y + 5} l10 5 l10 -5 M ${x + 10} ${y + 10} v11`} {...s} />;
      case "Purchasing":
        return <path d={`M ${x} ${y} h4 l3 13 h12 l3 -9 h-16 M ${x + 9} ${y + 19} h0.1 M ${x + 18} ${y + 19} h0.1`} {...s} />;
      case "HR":
        return <path d={`M ${x + 7} ${y + 7} m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 M ${x} ${y + 21} a7 7 0 0 1 14 0 M ${x + 16} ${y + 4} a4 4 0 0 1 0 8 M ${x + 18} ${y + 15} a6 6 0 0 1 4 6`} {...s} />;
      default:
        return <path d={`M ${x + 10} ${y} a10 10 0 1 0 0.1 0 M ${x + 13} ${y + 6} a3 3 0 0 0 -6 0 c0 4 6 2 6 6 a3 3 0 0 1 -6 0 M ${x + 10} ${y + 3} v14`} {...s} />;
    }
  };
  return (
    <Frame id={id}>
      <g filter={`url(#${id}-shadow)`}>
        <rect x={96} y={36} width={340} height={330} rx={20} {...panel(id)} />
      </g>
      <Dots x={116} y={58} />
      <text x={160} y={62} fontSize={12} fontWeight={600} fill="#ffffff" fillOpacity={0.85} fontFamily="inherit">
        Operations
      </text>
      {tiles.map((t) => (
        <g key={t.label}>
          <rect
            x={t.x}
            y={t.y}
            width={120}
            height={88}
            rx={14}
            fill={t.hot ? `url(#${id}-accent)` : "#ffffff"}
            fillOpacity={t.hot ? 1 : 0.05}
            stroke={line}
            strokeOpacity={t.hot ? 0 : 0.18}
          />
          {icon(t.label, t.x + 14, t.y + 14, t.hot ? "#052226" : line)}
          <text x={t.x + 14} y={t.y + 58} fontSize={10} fontWeight={600} fill={t.hot ? "#052226" : "#ffffff"} fillOpacity={t.hot ? 0.7 : 0.55} fontFamily="inherit">
            {t.label}
          </text>
          <text x={t.x + 14} y={t.y + 74} fontSize={12} fontWeight={700} fill={t.hot ? "#052226" : "#ffffff"} fontFamily="inherit">
            {t.value}
          </text>
        </g>
      ))}
      {[30, 46, 38, 58, 50, 70, 62, 80].map((h, i) => (
        <rect key={i} x={212 + i * 26} y={340 - h * 0.6} width={16} height={h * 0.6} rx={4} fill={line} opacity={i === 7 ? 0.9 : 0.3} />
      ))}
      {/* Stock alert */}
      <g filter={`url(#${id}-shadow)`}>
        <rect x={22} y={282} width={168} height={60} rx={16} fill="#0b2a2e" stroke={`url(#${id}-edge)`} strokeWidth={1.2} />
      </g>
      <circle cx={48} cy={312} r={13} fill="#f2c879" fillOpacity={0.18} />
      <path d="M48 305 v8 M48 318 h0.1" stroke="#f2c879" strokeWidth={2.4} strokeLinecap="round" />
      <text x={70} y={308} fontSize={11} fontWeight={700} fill="#ffffff" fontFamily="inherit">
        Low stock
      </text>
      <text x={70} y={324} fontSize={9} fill="#ffffff" fillOpacity={0.5} fontFamily="inherit">
        12 items need reorder
      </text>
    </Frame>
  );
}

/* Internal & external software: the team's admin panel behind, the client portal in front */
export function SoftwareGraphic() {
  const id = "g-soft";
  const rows = [
    { name: "Order #2048", status: "In production", w: 0.62 },
    { name: "Order #2047", status: "Dispatched", w: 0.86 },
    { name: "Order #2046", status: "Invoiced", w: 1 },
  ];
  const steps = [
    { label: "Order placed", done: true },
    { label: "In production", done: true },
    { label: "Dispatched", done: false },
  ];
  return (
    <Frame id={id}>
      {/* Internal: team workspace */}
      <rect x={120} y={34} width={320} height={232} rx={18} {...panel(id)} opacity={0.85} filter={`url(#${id}-shadow)`} />
      <Dots x={140} y={56} />
      <text x={186} y={60} fontSize={10} fontWeight={600} fill="#ffffff" fillOpacity={0.55} fontFamily="inherit">
        Internal · Team workspace
      </text>
      {rows.map((r, i) => (
        <g key={r.name}>
          <rect x={232} y={82 + i * 44} width={180} height={34} rx={10} fill="#ffffff" fillOpacity={0.05} stroke={line} strokeOpacity={0.14} />
          <text x={246} y={97 + i * 44} fontSize={10} fontWeight={700} fill="#ffffff" fontFamily="inherit">
            {r.name}
          </text>
          <text x={246} y={110 + i * 44} fontSize={8.5} fill="#ffffff" fillOpacity={0.5} fontFamily="inherit">
            {r.status}
          </text>
          <rect x={330} y={101 + i * 44} width={66} height={4} rx={2} fill="#ffffff" fillOpacity={0.1} />
          <rect x={330} y={101 + i * 44} width={66 * r.w} height={4} rx={2} fill={line} opacity={0.8} />
        </g>
      ))}

      {/* Sync between the two */}
      <path d="M212 150 C 232 150, 232 112, 232 99" fill="none" stroke={line} strokeWidth={1.6} strokeDasharray="4 4" opacity={0.6} />
      <circle cx={212} cy={150} r={4} fill={line} />

      {/* External: client portal */}
      <g filter={`url(#${id}-shadow)`}>
        <rect x={28} y={128} width={184} height={206} rx={20} fill="#0b2a2e" stroke={`url(#${id}-edge)`} strokeWidth={1.2} />
      </g>
      <text x={46} y={156} fontSize={12} fontWeight={700} fill="#ffffff" fontFamily="inherit">
        Client portal
      </text>
      <rect x={136} y={144} width={60} height={18} rx={9} fill={`url(#${id}-accent)`} />
      <text x={166} y={156.5} fontSize={8.5} fontWeight={700} fill="#052226" textAnchor="middle" fontFamily="inherit">
        External
      </text>
      <text x={46} y={184} fontSize={9} fill="#ffffff" fillOpacity={0.5} fontFamily="inherit">
        Order #2048
      </text>
      {steps.map((s, i) => (
        <g key={s.label}>
          {i < steps.length - 1 && (
            <line x1={54} y1={206 + i * 30} x2={54} y2={230 + i * 30} stroke={line} strokeOpacity={s.done && steps[i + 1].done ? 0.8 : 0.2} strokeWidth={2} />
          )}
          <circle cx={54} cy={202 + i * 30} r={7} fill={s.done ? line : "none"} stroke={line} strokeOpacity={s.done ? 1 : 0.4} strokeWidth={1.5} />
          {s.done && <path d={`M50.5 ${202 + i * 30} l2.5 2.5 l4.5 -5`} fill="none" stroke="#052226" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />}
          <text x={70} y={206 + i * 30} fontSize={10} fontWeight={s.done ? 600 : 400} fill="#ffffff" fillOpacity={s.done ? 0.9 : 0.45} fontFamily="inherit">
            {s.label}
          </text>
        </g>
      ))}
      <rect x={44} y={290} width={152} height={30} rx={15} fill={`url(#${id}-accent)`} />
      <text x={120} y={309} fontSize={10} fontWeight={700} fill="#052226" textAnchor="middle" fontFamily="inherit">
        Track order
      </text>
    </Frame>
  );
}
