import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import TiltCard from "./TiltCard";

/*
  "Thoughts"-style cards: dark tiles with generated tech artwork behind the text.
  The artwork is inline SVG built from a seeded random generator, so it renders
  identically on server and client and stays sharp at any size.
*/

function seeded(seed: number) {
  let s = seed;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r2 = (n: number) => Math.round(n * 10) / 10;

/* ---------- Card 1: AI agents (neural strands around an AI chip) ---------- */

function buildNeural() {
  const rand = seeded(7);
  const ox = 200;
  const oy = 230;
  const strands: { d: string; o: number }[] = [];
  const nodes: { x: number; y: number; r: number; glow: boolean }[] = [];
  for (let i = 0; i < 64; i++) {
    const a = rand() * Math.PI * 2;
    const len = 180 + rand() * 260;
    const ex = ox + Math.cos(a) * len;
    const ey = oy + Math.sin(a) * len * 1.2;
    const cx = ox + Math.cos(a + (rand() - 0.5) * 1.6) * len * 0.45;
    const cy = oy + Math.sin(a + (rand() - 0.5) * 1.6) * len * 0.45;
    strands.push({ d: `M${ox} ${oy} Q${r2(cx)} ${r2(cy)} ${r2(ex)} ${r2(ey)}`, o: 0.08 + rand() * 0.22 });
    if (i % 4 === 0) {
      const t = 0.45 + rand() * 0.4;
      const x = (1 - t) * (1 - t) * ox + 2 * (1 - t) * t * cx + t * t * ex;
      const y = (1 - t) * (1 - t) * oy + 2 * (1 - t) * t * cy + t * t * ey;
      nodes.push({ x: r2(x), y: r2(y), r: 2 + rand() * 4, glow: rand() > 0.55 });
    }
  }
  return { strands, nodes };
}

const neural = buildNeural();

function AgentsArt() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="ag-glow" cx="0.5" cy="0.46" r="0.5">
          <stop offset="0%" stopColor="#0d8c94" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#0d8c94" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="#050707" />
      <rect width="400" height="500" fill="url(#ag-glow)" />
      {neural.strands.map((s, i) => (
        <path key={i} d={s.d} fill="none" stroke="#fff" strokeOpacity={s.o} strokeWidth="0.7" />
      ))}
      {neural.nodes.map((n, i) => (
        <circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={n.r}
          fill={n.glow ? "#3dfafc" : "#9aa5a6"}
          fillOpacity={n.glow ? 0.55 : 0.35}
        />
      ))}
      {/* AI chip */}
      <g transform="translate(200 230)">
        {[-24, -8, 8, 24].map((p) => (
          <g key={p} stroke="#fff" strokeOpacity="0.35" strokeWidth="1.2">
            <line x1={p} y1={-46} x2={p} y2={-58} />
            <line x1={p} y1={46} x2={p} y2={58} />
            <line x1={-46} y1={p} x2={-58} y2={p} />
            <line x1={46} y1={p} x2={58} y2={p} />
          </g>
        ))}
        <rect x="-46" y="-46" width="92" height="92" rx="18" fill="#0b0f10" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="-36" y="-36" width="72" height="72" rx="12" fill="none" stroke="#3dfafc" strokeOpacity="0.35" />
        <text x="0" y="12" textAnchor="middle" fontSize="34" fontWeight="700" fill="#fff" fillOpacity="0.8" fontFamily="inherit">
          AI
        </text>
      </g>
    </svg>
  );
}

/* ---------- Card 2: custom software (code windows around a code chip) ---------- */

function buildCode(seed: number, rows: number) {
  const rand = seeded(seed);
  const colors = ["#3dfafc", "#ffffff", "#7b8a8c", "#0d8c94"];
  return Array.from({ length: rows }, () => {
    const indent = Math.floor(rand() * 3) * 10;
    const segs: { w: number; c: string }[] = [];
    const count = 1 + Math.floor(rand() * 3);
    for (let i = 0; i < count; i++) segs.push({ w: 14 + Math.floor(rand() * 40), c: colors[Math.floor(rand() * colors.length)] });
    return { indent, segs };
  });
}

function CodeWindow({ x, y, w, h, seed, opacity }: { x: number; y: number; w: number; h: number; seed: number; opacity: number }) {
  const rows = buildCode(seed, Math.floor((h - 30) / 13));
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <rect width={w} height={h} rx="10" fill="#0a0e0f" stroke="#fff" strokeOpacity="0.18" />
      <line x1="0" y1="22" x2={w} y2="22" stroke="#fff" strokeOpacity="0.12" />
      {[12, 24, 36].map((cx) => (
        <circle key={cx} cx={cx} cy="11" r="3" fill="#fff" fillOpacity="0.25" />
      ))}
      {rows.map((row, i) => {
        let cursor = 12 + row.indent;
        return row.segs.map((s, j) => {
          const el = (
            <rect key={`${i}-${j}`} x={cursor} y={32 + i * 13} width={Math.min(s.w, w - cursor - 10)} height="4" rx="2" fill={s.c} fillOpacity="0.45" />
          );
          cursor += s.w + 6;
          return cursor < w ? el : null;
        });
      })}
    </g>
  );
}

function SoftwareArt() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <pattern id="sw-dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#fff" fillOpacity="0.08" />
        </pattern>
        <radialGradient id="sw-glow" cx="0.5" cy="0.45" r="0.5">
          <stop offset="0%" stopColor="#0d8c94" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#0d8c94" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="#050707" />
      <rect width="400" height="500" fill="url(#sw-dots)" />
      <rect width="400" height="500" fill="url(#sw-glow)" />
      <line x1="200" y1="0" x2="200" y2="500" stroke="#fff" strokeOpacity="0.2" />
      <CodeWindow x={-30} y={40} w={200} h={150} seed={11} opacity={0.55} />
      <CodeWindow x={250} y={70} w={190} h={210} seed={23} opacity={0.6} />
      <CodeWindow x={20} y={300} w={150} h={120} seed={37} opacity={0.35} />
      <CodeWindow x={255} y={330} w={170} h={140} seed={41} opacity={0.3} />
      {/* Circuit traces from the chip */}
      <g stroke="#3dfafc" strokeOpacity="0.4" strokeWidth="1.2" fill="none">
        <path d="M154 225 H110 V160 H70" />
        <path d="M154 245 H90 V280 H40" />
        <path d="M246 225 H300 V180" />
        <path d="M246 245 H320 V300 H360" />
      </g>
      <g fill="#3dfafc" fillOpacity="0.7">
        <circle cx="70" cy="160" r="3" />
        <circle cx="40" cy="280" r="3" />
        <circle cx="300" cy="180" r="3" />
        <circle cx="360" cy="300" r="3" />
      </g>
      <g transform="translate(200 235)">
        <rect x="-46" y="-46" width="92" height="92" rx="18" fill="#0b0f10" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.5" />
        <text x="0" y="11" textAnchor="middle" fontSize="30" fontWeight="700" fill="#fff" fillOpacity="0.8" fontFamily="inherit">
          {"</>"}
        </text>
      </g>
    </svg>
  );
}

/* ---------- Card 3: all services (orbit rings around a growth chip) ---------- */

const orbitNodes = (() => {
  const rand = seeded(53);
  const rings = [70, 115, 165, 220];
  return rings.flatMap((r, ri) =>
    Array.from({ length: 2 + ri }, () => {
      const a = rand() * Math.PI * 2;
      return { x: r2(200 + Math.cos(a) * r), y: r2(300 + Math.sin(a) * r * 0.9), r: 2.5 + rand() * 3, glow: rand() > 0.5 };
    }),
  );
})();

function ServicesArt() {
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="sv-glow" cx="0.5" cy="0.6" r="0.5">
          <stop offset="0%" stopColor="#0d8c94" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#0d8c94" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="#050707" />
      <rect width="400" height="500" fill="url(#sv-glow)" />
      {[70, 115, 165, 220, 280].map((r, i) => (
        <ellipse
          key={r}
          cx="200"
          cy="300"
          rx={r}
          ry={r * 0.9}
          fill="none"
          stroke="#fff"
          strokeOpacity={0.2 - i * 0.03}
          strokeDasharray={i % 2 ? "3 6" : undefined}
        />
      ))}
      {/* Rising growth line */}
      <polyline
        points="40,430 110,390 160,405 230,330 290,345 370,250"
        fill="none"
        stroke="#3dfafc"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      {orbitNodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={n.r} fill={n.glow ? "#3dfafc" : "#9aa5a6"} fillOpacity={n.glow ? 0.6 : 0.35} />
      ))}
      <g transform="translate(200 300)">
        <rect x="-40" y="-40" width="80" height="80" rx="16" fill="#0b0f10" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.5" />
        <path d="M-14 14 L14 -14 M-4 -14 H14 V4" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

const cards = [
  {
    tag: "AI Automation",
    title: "AI Agents That Work Around the Clock",
    text: "Smart AI agents and chatbots that answer customers, qualify leads and automate repetitive tasks for your business.",
    Art: AgentsArt,
  },
  {
    tag: "Software Development",
    title: "Custom Software Built to Scale",
    text: "Web apps, dashboards and internal tools engineered with clean code, solid architecture and room to grow.",
    Art: SoftwareArt,
  },
];

export default function Agency() {
  return (
    <section
      className="text-white"
      style={{
        // Black edges with a teal glow behind the heading and a stronger one at the bottom
        background:
          "radial-gradient(ellipse 60% 45% at 50% 100%, rgba(13,140,148,0.95) 0%, rgba(13,140,148,0) 100%)," +
          "radial-gradient(ellipse 45% 55% at 50% 20%, rgba(13,120,128,0.75) 0%, rgba(13,120,128,0) 100%)," +
          "linear-gradient(90deg, #000 0%, #03292d 30%, #05464c 50%, #03292d 70%, #000 100%)",
      }}
    >
      <div className="container-x py-12 lg:py-16">
        <div className="mx-auto max-w-[820px] text-center">
          <p className="text-lg md:text-2xl">
            Full-Service <span className="font-bold">Digital Agency</span>
          </p>
          <h2 className="mt-5 text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Creative Digital <span className="font-semibold">Solutions for Growth.</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/80">
            From branding and web design to WordPress, Shopify, development, and
            digital marketing, Tribicx delivers powerful solutions that
            strengthen your brand and drive real business growth.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-4 lg:gap-6">
          {cards.map(({ tag, title, text, Art }) => (
            <TiltCard key={title} className="group" style={{ aspectRatio: "4 / 5" }}>
              <article className="absolute inset-0 overflow-hidden rounded-3xl border border-white/10 bg-[#050707]">
                <Art />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
              </article>
              {/* Floats above the card so it shifts against the artwork as the card tilts */}
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-4 lg:p-6 xl:p-7" style={{ transform: "translateZ(30px)" }}>
                <p className="text-xs font-semibold tracking-wide text-[#3dfafc]">{tag}</p>
                <h3 className="mt-3 text-2xl font-medium leading-tight md:text-lg lg:text-2xl xl:text-[28px]">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60 md:mt-2 md:leading-snug lg:mt-3 lg:leading-relaxed">{text}</p>
              </div>
            </TiltCard>
          ))}

          <TiltCard style={{ aspectRatio: "4 / 5" }}>
            <Link
              href="/services"
              aria-label="Explore all Tribicx services"
              className="group absolute inset-0 block"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="absolute inset-0 overflow-hidden rounded-3xl border border-white/10 bg-[#050707] transition-colors group-hover:border-[#3dfafc]/40">
                <ServicesArt />
                {/* Dark at the top and bottom so both lines of text stay readable */}
                <div className="absolute inset-0 bg-gradient-to-b from-black via-black/30 to-black/80" />
              </div>
              <div
                className="absolute inset-0 flex flex-col justify-between p-7 md:p-4 lg:p-6 xl:p-8"
                style={{ transform: "translateZ(30px)" }}
              >
                <p className="text-3xl font-medium leading-tight md:text-xl lg:text-[26px] xl:text-[34px]">
                  See how we build products with technical clarity and structural craft.
                </p>
                <span className="inline-flex items-center gap-3 font-semibold text-white md:text-sm lg:text-base transition-transform duration-300 group-hover:translate-x-1">
                  Explore All Services
                  <span className="grid h-6 w-6 place-items-center rounded-md border border-white/70 transition-colors group-hover:bg-white group-hover:text-black">
                    <ArrowUpRight size={14} />
                  </span>
                </span>
              </div>
            </Link>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
