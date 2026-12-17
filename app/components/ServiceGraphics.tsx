/*
  Decorative SVG graphics for the service cards.
  Every graphic uses the same 420x350 frame anchored to the card's right edge.
  Depth comes from: a dark drop shadow on each layer, a vertical teal gradient
  (dark at top, bright cyan at bottom), a thin light edge, and a bright cyan
  glow at the bottom center.
*/

const CX = 258; // horizontal center of the graphics inside the frame

type SvgProps = { id: string; children: React.ReactNode; defs?: React.ReactNode };

function Frame({ id, children, defs }: SvgProps) {
  return (
    <svg
      viewBox="0 0 420 350"
      preserveAspectRatio="xMaxYMax meet"
      overflow="visible"
      className="h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        {/* Dark shadow cast by each layer onto the one behind it */}
        <filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="-10" stdDeviation="12" floodColor="#000" floodOpacity="0.75" />
        </filter>
        {/* Soft glow for edges and lines */}
        <filter id={`${id}-glow`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {/* Big blur for the bottom light */}
        <filter id={`${id}-haze`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="35" />
        </filter>
        {/* Layer fill: dark teal at top, bright cyan at bottom */}
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05242b" />
          <stop offset="55%" stopColor="#086b78" />
          <stop offset="100%" stopColor="#0fd6e2" />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3dfafc" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#3dfafc" stopOpacity="0.7" />
        </linearGradient>
        {defs}
      </defs>
      {children}
    </svg>
  );
}

function BottomGlow({ id, opacity = 0.7 }: { id: string; opacity?: number }) {
  return (
    <ellipse
      cx={CX}
      cy={360}
      rx={150}
      ry={70}
      fill="#00e5f0"
      opacity={opacity}
      filter={`url(#${id}-haze)`}
    />
  );
}

function layerProps(id: string, i: number, total: number) {
  return {
    fill: `url(#${id}-fill)`,
    fillOpacity: 0.55 + (0.45 * i) / (total - 1),
    stroke: `url(#${id}-edge)`,
    strokeWidth: 1.2,
    filter: `url(#${id}-shadow)`,
  };
}

/* 1. Stacked rounded diamonds */
export function LayersGraphic() {
  const id = "g-layers";
  const layers = [
    { y: 250, size: 240 },
    { y: 200, size: 240 },
    { y: 150, size: 240 },
    { y: 148, size: 160 },
  ];
  return (
    <Frame id={id}>
      <BottomGlow id={id} opacity={0.35} />
      {layers.map((l, i) => (
        <rect
          key={i}
          x={-l.size / 2}
          y={-l.size / 2}
          width={l.size}
          height={l.size}
          rx={42}
          transform={`translate(${CX} ${l.y}) scale(1 0.68) rotate(45)`}
          vectorEffect="non-scaling-stroke"
          {...layerProps(id, i, layers.length)}
          filter={`url(#${id}-dshadow)`}
        />
      ))}
      <defs>
        {/* Diamonds sit on top of each other, so their shadow falls downward */}
        <filter id={`${id}-dshadow`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#000" floodOpacity="0.8" />
        </filter>
      </defs>
    </Frame>
  );
}

/* 2. Concentric arcs rising from the bottom */
export function ArcsGraphic() {
  const id = "g-arcs";
  // Measured from the design: each smaller circle sits a little lower,
  // so the rings bunch up towards the bottom of the card.
  const circles = [
    { r: 258, cy: 265 },
    { r: 215, cy: 288 },
    { r: 170, cy: 303 },
    { r: 123, cy: 316 },
    { r: 76, cy: 327 },
  ];
  return (
    <Frame id={id}>
      {circles.map((c, i) => (
        <circle key={c.r} cx={263} cy={c.cy} r={c.r} {...layerProps(id, i, circles.length)} />
      ))}
      <BottomGlow id={id} />
    </Frame>
  );
}

/* 3. Nested rounded boxes from the bottom-right corner */
export function BoxesGraphic() {
  const id = "g-boxes";
  const boxes = [
    { x: -3, y: 20, w: 520 },
    { x: 20, y: 93, w: 520 },
    { x: 53, y: 160, w: 520 },
    { x: 103, y: 232, w: 312 },
  ];
  return (
    <Frame id={id}>
      {boxes.map((b, i) => (
        <rect
          key={i}
          x={b.x}
          y={b.y}
          width={b.w}
          height={400}
          rx={42}
          {...layerProps(id, i, boxes.length)}
        />
      ))}
      <BottomGlow id={id} />
    </Frame>
  );
}

/* 4. Nested house shapes: pointed top, straight sides */
export function PeaksGraphic() {
  const id = "g-peaks";
  const shapes = [
    { left: 8, apex: -40 },
    { left: 52, apex: 86 },
    { left: 98, apex: 147 },
    { left: 147, apex: 214 },
  ];
  return (
    <Frame id={id}>
      {/* Dark teal backdrop with a hard left edge, as in the design */}
      <rect x={0} y={0} width={420} height={350} fill={`url(#${id}-fill)`} opacity={0.35} />
      {shapes.map((s, i) => {
        const half = CX - s.left;
        const shoulder = s.apex + half * 0.6;
        const right = CX + half;
        return (
          <path
            key={i}
            d={`M ${s.left} 380 L ${s.left} ${shoulder} L ${CX} ${s.apex} L ${right} ${shoulder} L ${right} 380 Z`}
            strokeLinejoin="round"
            {...layerProps(id, i, shapes.length)}
          />
        );
      })}
      <BottomGlow id={id} />
    </Frame>
  );
}

/* 5. Glowing bell curves */
export function WavesGraphic() {
  const id = "g-waves";
  const base = 420;
  const peaks = [77, 144, 201, 259];
  const curve = (peak: number) => {
    const w = base - peak - 30 + 45;
    return `M ${CX - w} ${base} L ${CX - 45} ${peak + 30} Q ${CX} ${peak - 8} ${CX + 45} ${peak + 30} L ${CX + w} ${base}`;
  };
  return (
    <Frame
      id={id}
      defs={
        <linearGradient id={`${id}-under`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a6f7b" stopOpacity="0.9" />
          <stop offset="35%" stopColor="#042a31" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.9" />
        </linearGradient>
      }
    >
      {/* Cyan fog on the left and the bottom */}
      <ellipse cx={60} cy={300} rx={80} ry={120} fill="#0a8f9c" opacity={0.35} filter={`url(#${id}-haze)`} />
      {peaks.map((peak) => (
        <g key={peak}>
          {/* Band under each line, with a dark shadow cast upward */}
          <path d={`${curve(peak)} Z`} fill={`url(#${id}-under)`} filter={`url(#${id}-shadow)`} />
          {/* Wide soft glow + crisp bright line */}
          <path d={curve(peak)} fill="none" stroke="#3dfafc" strokeOpacity="0.35" strokeWidth="6" filter={`url(#${id}-glow)`} />
          <path d={curve(peak)} fill="none" stroke="#7ffcfd" strokeWidth="1.5" />
        </g>
      ))}
      <BottomGlow id={id} opacity={0.8} />
    </Frame>
  );
}
