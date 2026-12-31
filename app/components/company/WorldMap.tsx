import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import shapes from "../../lib/worldShapes.json";
import { h2 } from "../service/styles";
import { h3, wrap } from "../industries/parts";

/*
  Where our clients are. To add a country, add a line to `countries`:
  `name` as written in app/lib/worldShapes.json, `at` is the longitude and latitude of its dot,
  `side` is where its label stands on the map.
  Shapes: Natural Earth (public domain), drawn in the Miller projection. The grey map is public/assets/img/company/world.svg.
*/

type Country = { name: keyof typeof shapes; label?: string; at: [number, number]; side: "left" | "right"; work: string; href?: string };

const home: [number, number] = [67, 24.9];

const countries: Country[] = [
  { name: "United States of America", label: "United States", at: [-98, 39], side: "left", work: "Startups and growing businesses" },
  { name: "United Kingdom", at: [-1.5, 52.6], side: "left", work: "Solar website with a savings calculator", href: "/portfolio/lunar-solar" },
  { name: "Portugal", at: [-8, 39.6], side: "left", work: "Website for a personal growth brand", href: "/portfolio/i-have-the-power" },
  { name: "Italy", at: [12.5, 42.8], side: "right", work: "Online marketplace for everyday deals", href: "/portfolio/global-select" },
  { name: "Australia", at: [134, -25], side: "right", work: "Online store for supplements", href: "/portfolio/sunraysia-supplements" },
  { name: "Pakistan", at: home, side: "right", work: "Our home base in Karachi" },
];

const width = 1000;
const height = 491;
const miller = (lat: number) => 1.25 * Math.log(Math.tan(Math.PI / 4 + (0.4 * lat * Math.PI) / 180));
const round = (n: number) => Math.round(n * 10) / 10;
const place = ([lon, lat]: [number, number]) => [round(((lon + 180) / 360) * width), round(((miller(83.7) - miller(lat)) * width) / (2 * Math.PI))];

export default function WorldMap() {
  const [hx, hy] = place(home);
  return (
    <section className="overflow-hidden bg-white text-black">
      <div className={wrap}>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
          <h2 className={h2}>Based in Karachi, working across borders</h2>
          <p className="max-w-[52ch] text-lg leading-relaxed text-black/70">We work remotely with clients in different time zones. Regular calls and a shared board keep everyone close to the project.</p>
        </div>

        <div data-reveal className="-mx-5 mt-10 lg:mx-0 lg:mt-14">
          <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`World map with ${countries.map((c) => c.label ?? c.name).join(", ")} marked`} className="block w-full">
            <image href="/assets/img/company/world.svg" width={width} height={height} />
            {countries.map((c) => <path key={c.name} d={shapes[c.name]} fill="#0d7a76" stroke="#fff" strokeWidth="0.6" />)}
            {countries.filter((c) => c.at !== home).map((c) => {
              const [x, y] = place(c.at);
              // The curve bends upwards, more over a longer distance
              const bend = Math.abs(x - hx) * 0.28 + 20;
              return <path key={c.name} d={`M${hx} ${hy} Q${round((x + hx) / 2)} ${round(Math.min(y, hy) - bend)} ${x} ${y}`} fill="none" stroke="#041111" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="3 4" strokeLinecap="round" />;
            })}
            {countries.map((c) => {
              const [x, y] = place(c.at);
              const text = c.label ?? c.name;
              const w = text.length * 6.6 + 20;
              const left = c.side === "left" ? x - w - 10 : x + 10;
              return (
                <g key={c.name}>
                  <circle cx={x} cy={y} r="7" fill="#3dfafc" fillOpacity="0.45" className="origin-center animate-ping [animation-duration:2.4s] [transform-box:fill-box] motion-reduce:animate-none" />
                  <circle cx={x} cy={y} r="4.5" fill="#3dfafc" stroke="#041111" strokeWidth="1.6" />
                  <g className="max-md:hidden">
                    <rect x={left} y={y - 11} width={w} height="22" rx="11" fill="#041111" />
                    <text x={left + w / 2} y={y + 4} fontSize="11.5" fontWeight="600" fill="#fff" textAnchor="middle" fontFamily="inherit">{text}</text>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>

        <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {countries.map((c) => {
            const content = (
              <>
                <span>
                  <h3 className={`${h3} transition-colors group-hover:text-[#0d7a76]`}>{c.label ?? c.name}</h3>
                  <span className="mt-1.5 block text-base text-black/70">{c.work}</span>
                </span>
                {c.href && <ArrowUpRight size={22} aria-hidden="true" className="mt-1 shrink-0 text-[#0d7a76] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
              </>
            );
            const row = "flex h-full items-start justify-between gap-4 border-t border-black/15 py-6";
            return <li key={c.name}>{c.href ? <Link href={c.href} className={`group ${row}`}>{content}</Link> : <div className={row}>{content}</div>}</li>;
          })}
        </ul>
      </div>
    </section>
  );
}
