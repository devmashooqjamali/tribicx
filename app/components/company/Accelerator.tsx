import Image from "next/image";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { projects } from "../../lib/projects";
import Navbar from "../Navbar";
import { h2, ease } from "../service/styles";
import { h1, h3, wrap } from "../industries/parts";
import { Buttons, contact, meeting, Photo } from "./parts";

/* Accelerator: a night launch. The flight path crosses the hero, and the programme is a stack of stages you scroll through. */

const milestones = [
  { x: 150, y: 372, label: "Idea" },
  { x: 480, y: 318, label: "Prototype" },
  { x: 830, y: 214, label: "MVP" },
  { x: 1120, y: 76, label: "Launch" },
];

const programme = [
  { title: "Idea validation", text: "Workshops to define your users, their problem and the smallest useful product.", gets: ["User and problem statement", "Feature list in order of value", "Fixed scope for the first version"], tone: "bg-[#c9c4ff] text-[#0f0b33]" },
  { title: "Design sprint", text: "A clickable prototype you can test with users and show to investors.", gets: ["Main screens in your brand", "Clickable prototype", "Feedback from real people"], tone: "bg-[#8fd6d1] text-[#041111]" },
  { title: "MVP build", text: "A production-ready first version on a stack that can grow.", gets: ["Working demo every two weeks", "Accounts, payments and admin", "Code that belongs to you"], tone: "bg-[#ffd36b] text-[#231800]" },
  { title: "Launch support", text: "Store submission, analytics and a plan for your first users.", gets: ["App store or web release", "Analytics from day one", "Fixes while people start using it"], tone: "bg-[#ff9d78] text-[#2a0f04]" },
];

const fits = ["You know the problem well and want to solve it", "You need a first version within months, not years", "You want technical guidance next to the build"];
const misfits = ["You need funding only; we build, we do not invest", "You want every feature in the first release", "You already have a large team in place"];

const examples = ["why-not", "pet-ai-coach"].flatMap((slug) => projects.find((p) => p.slug === slug) ?? []);

export default function Accelerator() {
  return (
    <>
      <section data-no-reveal className="relative isolate overflow-hidden text-white" style={{ background: "linear-gradient(180deg, #0b0826 0%, #191350 60%, #3a2f8f 100%)" }}>
        <Navbar theme="transparent" />
        <div className="container-x pt-8 lg:pt-14">
          <h1 className={`rise max-w-[11ch] ${h1} xl:text-[104px]!`}>From idea to MVP, fast</h1>
          <p className="rise rise-2 mt-7 max-w-[44ch] text-lg leading-relaxed text-white/85">
            Startup-friendly packages to design, build and launch your first product, with guidance at every step.
          </p>
          <Buttons className="rise rise-3 mt-9" actions={[{ label: "Start Your Project", href: contact }, meeting]} />
        </div>
        {/* Flight path */}
        <svg viewBox="0 0 1280 450" role="img" aria-label="Path from idea to prototype, MVP and launch" className="rise rise-4 mt-6 w-full overflow-visible lg:-mt-32 xl:-mt-44" fill="none">
          {[[640, 110], [760, 50], [960, 30], [1210, 190], [1030, 330], [700, 380], [330, 250]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.5" fill="#fff" fillOpacity="0.6" />)}
          <path d="M0 392 C420 372 860 270 1240 0 L1280 -28 V450 H0Z" fill="#fff" fillOpacity="0.05" />
          <path d="M0 392 C420 372 860 270 1240 0 L1280 -28" stroke="#ffd36b" strokeWidth="4" strokeLinecap="round" />
          {milestones.map((m) => (
            <g key={m.label}>
              <circle cx={m.x} cy={m.y} r="12" fill="#191350" stroke="#ffd36b" strokeWidth="5" />
              <text x={m.x + 6} y={m.y + 50} fill="#fff" fontSize="26" fontWeight="600" fontFamily="inherit">{m.label}</text>
            </g>
          ))}
        </svg>
      </section>

      {/* Programme: the cards stack up while you scroll */}
      <section className="bg-white text-black">
        <div className={wrap}>
          <h2 className={`max-w-[18ch] ${h2}`}>What the programme includes</h2>
          <ol data-no-reveal className="mt-12 grid gap-5 lg:mt-16">
            {programme.map((p, i) => (
              <li key={p.title} className={`rounded-[32px] p-8 sm:p-12 lg:sticky lg:min-h-[380px] lg:p-14 ${p.tone}`} style={{ top: `${40 + i * 26}px` }}>
                <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
                  <div>
                    <h3 className="text-[38px] font-semibold leading-none tracking-[-0.04em] lg:text-[64px]">{p.title}</h3>
                    <p className="mt-6 max-w-[40ch] text-xl leading-relaxed">{p.text}</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold">You get</p>
                    <ul className="mt-4">
                      {p.gets.map((g) => <li key={g} className="border-t border-current/25 py-4 text-lg">{g}</li>)}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Fit */}
      <section className="bg-[#f1efff] text-black">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20`}>
          <Photo name="accelerator-team" alt="Startup team talking at a table" sizes="(min-width: 1024px) 45vw, 100vw" className="min-h-[300px] rounded-[28px]" />
          <div>
            <h2 className={h2}>Is it right for you?</h2>
            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              {[{ title: "A good fit", items: fits, Icon: Check }, { title: "Probably not", items: misfits, Icon: Minus }].map(({ title, items, Icon }) => (
                <div key={title}>
                  <h3 className={h3}>{title}</h3>
                  <ul className="mt-5 grid gap-4">
                    {items.map((t) => <li key={t} className="flex gap-3 text-lg leading-snug text-black/80"><Icon size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-[#4a3fb0]" /> {t}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-10 border-t border-black/15 pt-6 text-lg leading-relaxed text-black/75">Most first versions take 8 to 12 weeks. We agree on scope and price before the work begins.</p>
          </div>
        </div>
      </section>

      {/* Examples */}
      <section className="bg-[#0b0826] text-white">
        <div className={wrap}>
          <h2 className={`max-w-[20ch] ${h2}`}>New products we helped bring to life</h2>
          <ul className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-6">
            {examples.map((p) => (
              <li key={p.slug}>
                <Link href={`/portfolio/${p.slug}`} className="group block rounded-[28px]">
                  <div className="relative aspect-[16/11] overflow-hidden rounded-[28px]">
                    <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className={`object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none ${ease}`} />
                  </div>
                  <h3 className="mt-6 text-[28px] font-semibold leading-tight tracking-[-0.02em] group-hover:text-[#ffd36b]">{p.title}</h3>
                  <p className="mt-2 max-w-[52ch] text-lg leading-relaxed text-white/75">{p.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
