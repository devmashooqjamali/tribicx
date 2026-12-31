import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, MapPinned } from "lucide-react";
import shapes from "../../lib/worldShapes.json";
import { h2 } from "../service/styles";
import { h3, wrap } from "../industries/parts";

/*
  Where our clients are. To add a country, add a line to `countries`:
  `name` as written in app/lib/worldShapes.json, `at` is the longitude and latitude of its dot,
  `side` is where its label stands on the map, `flag` is a file in public/assets/img/flags.
  `tag` moves the label that far from the dot and draws a line to it, for places where dots are close together.
  Bahrain is too small to have a shape, and the Gulf dots are set slightly apart so each one can be seen.
  `open: true` is for a country where we take on projects but have no client yet; remove it once there is one.
  Shapes: Natural Earth (public domain), drawn in the Miller projection. The grey map is public/assets/img/company/world.svg.
*/

type Country = { name: keyof typeof shapes | "Bahrain"; label?: string; mapLabel?: string; at: [number, number]; side: "left" | "right" | "above" | "below"; tag?: [number, number]; flag: string; work: string; href?: string; open?: boolean };

const home: [number, number] = [67, 24.9];

const countries: Country[] = [
  { name: "United States of America", label: "United States", at: [-98, 39], side: "left", flag: "us", work: "Trading signals app", href: "/portfolio/tradedge" },
  { name: "United Kingdom", at: [-1.5, 52.6], side: "left", tag: [-70, -11], flag: "gb", work: "Website for PawPal" },
  { name: "France", at: [2.4, 47.2], side: "left", tag: [-44, 1], flag: "fr", work: "Solar website with a savings calculator", href: "/portfolio/lunar-solar" },
  { name: "Switzerland", at: [8.2, 46.8], side: "right", tag: [60, -2], flag: "ch", work: "Website for a personal growth brand", href: "/portfolio/i-have-the-power" },
  { name: "Portugal", at: [-8, 39.6], side: "left", flag: "pt", work: "Online marketplace for everyday deals", href: "/portfolio/global-select" },
  { name: "Italy", at: [13.5, 42], side: "below", flag: "it", work: "Online store built for Italian shoppers", href: "/portfolio/global-select" },
  { name: "Turkey", at: [35, 39], side: "right", flag: "tr", work: "Bulk mobile LCD store", href: "/portfolio/heiston" },
  { name: "Saudi Arabia", at: [44, 24], side: "left", flag: "sa", work: "AI pet care app", href: "/portfolio/pet-ai-coach" },
  { name: "Bahrain", at: [49.3, 27.6], side: "above", tag: [-36, -13], flag: "bh", work: "AI fitness app", href: "/portfolio/gorun-fitness" },
  { name: "Qatar", at: [51.3, 25], side: "below", tag: [-12, 32], flag: "qa", work: "Sales and inventory platform", href: "/portfolio/mapalu" },
  { name: "Australia", at: [134, -25], side: "right", flag: "au", work: "Online store for supplements", href: "/portfolio/sunraysia-supplements" },
  { name: "Pakistan", at: home, side: "right", flag: "pk", work: "Our home base in Karachi" },
  { name: "United Arab Emirates", mapLabel: "UAE", at: [54.6, 23.3], side: "below", tag: [30, 28], flag: "ae", work: "Open for new projects", open: true },
  { name: "Malaysia", at: [102, 4], side: "left", flag: "my", work: "Open for new projects", open: true },
  { name: "Germany", at: [10.4, 52], side: "right", tag: [48, -11], flag: "de", work: "Open for new projects", open: true },
  { name: "Canada", at: [-106, 58], side: "left", flag: "ca", work: "Open for new projects", open: true },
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
            {countries.map((c) => c.name !== "Bahrain" && <path key={c.name} d={shapes[c.name]} fill={c.open ? "#79c2bb" : "#0d7a76"} stroke="#fff" strokeWidth="0.6" />)}
            {countries.filter((c) => c.at !== home && !c.open).map((c) => {
              const [x, y] = place(c.at);
              // The curve bends upwards, more over a longer distance
              const bend = Math.abs(x - hx) * 0.28 + 20;
              return <path key={c.name} d={`M${hx} ${hy} Q${round((x + hx) / 2)} ${round(Math.min(y, hy) - bend)} ${x} ${y}`} fill="none" stroke="#041111" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="3 4" strokeLinecap="round" />;
            })}
            {countries.map((c) => {
              const [x, tip] = place(c.at);
              // The pin stands on the place; its label is level with the middle of the pin
              const y = tip - 8;
              const atHome = c.at === home;
              const Pin = atHome ? MapPinned : MapPin;
              const size = atHome ? 24 : 19;
              const text = c.mapLabel ?? c.label ?? c.name;
              const w = text.length * 6.6 + 20;
              const left = c.tag ? x + c.tag[0] - w / 2 : c.side === "left" ? x - w - 10 : c.side === "right" ? x + 10 : x - w / 2;
              const middle = c.tag ? y + c.tag[1] : c.side === "above" ? y - 21 : c.side === "below" ? y + 21 : y;
              return (
                <g key={c.name}>
                  {c.tag && <line x1={x} y1={y} x2={x + c.tag[0]} y2={middle} stroke="#041111" strokeWidth="1.2" className="max-md:hidden" />}
                  {!c.open && <circle cx={x} cy={tip} r="6" fill="#3dfafc" fillOpacity="0.45" className="origin-center animate-ping [animation-duration:2.4s] [transform-box:fill-box] motion-reduce:animate-none" />}
                  <Pin x={x - size / 2} y={tip - size * (atHome ? 0.75 : 0.92)} width={size} height={size} fill={c.open ? "#fff" : "#3dfafc"} stroke="#041111" strokeWidth="1.8" aria-hidden="true" />
                  <g className="max-md:hidden">
                    <rect x={left} y={middle - 11} width={w} height="22" rx="11" fill="#041111" />
                    <text x={left + w / 2} y={middle + 4} fontSize="11.5" fontWeight="600" fill="#fff" textAnchor="middle" fontFamily="inherit">{text}</text>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-base text-black/75 lg:justify-center">
          <li className="flex items-center gap-2.5"><span aria-hidden="true" className="h-4 w-4 rounded-full bg-[#0d7a76]" />Where our clients and team are</li>
          <li className="flex items-center gap-2.5"><span aria-hidden="true" className="h-4 w-4 rounded-full bg-[#79c2bb]" />Open for new projects</li>
        </ul>

        <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {countries.map((c) => {
            const content = (
              <>
                <Image src={`/assets/img/flags/${c.flag}.svg`} alt="" width={48} height={48} className="h-12 w-12 shrink-0 rounded-full border border-black/10 object-cover" />
                <span className="flex-1">
                  <h3 className={`${h3} transition-colors group-hover:text-[#0d7a76]`}>{c.label ?? c.name}</h3>
                  <span className="mt-1.5 block text-base text-black/70">{c.work}</span>
                </span>
                {c.href && <ArrowUpRight size={22} aria-hidden="true" className="shrink-0 text-[#0d7a76] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
              </>
            );
            const row = "flex h-full items-center gap-4 border-t border-black/15 py-6";
            return <li key={c.name}>{c.href ? <Link href={c.href} className={`group ${row}`}>{content}</Link> : <div className={row}>{content}</div>}</li>;
          })}
        </ul>
      </div>
    </section>
  );
}
