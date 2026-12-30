import type { CSSProperties } from "react";
import { Check, Clock, X } from "lucide-react";
import type { Industry } from "../../lib/industries";
import Navbar from "../Navbar";
import { h2 } from "../service/styles";
import Contribution from "./Contribution";
import { Actions, h1, h3, Photo, Work, wrap } from "./parts";

/* Startups: a planning wall. A 12-week plan under the title, then what to build now, later and not at all. */

// Start and end in weeks, out of 12
const plan = [
  { name: "Scope and prototype", from: 0, to: 3, tone: "bg-[#061a1a] text-white" },
  { name: "Core features", from: 2, to: 8, tone: "bg-[#0d7a76] text-white" },
  { name: "Payments and accounts", from: 5, to: 9, tone: "bg-[#8fd6d1] text-[#041111]" },
  { name: "Testing with users", from: 7, to: 11, tone: "bg-[#ffd36b] text-[#041111]" },
  { name: "Launch", from: 10, to: 12, tone: "bg-[#ff8a5c] text-[#041111]" },
];

const scope = [
  { icon: Check, title: "Build now", text: "What proves the idea", items: ["The one job your users came for", "Sign-up and accounts", "Payments, if people should pay", "Basic analytics"], tone: "bg-[#0d7a76] text-white", line: "border-white/25" },
  { icon: Clock, title: "Build later", text: "What makes it better", items: ["Team roles and permissions", "Integrations", "Advanced reports", "A second platform"], tone: "bg-[#d6ebe8] text-black", line: "border-black/15" },
  { icon: X, title: "Skip for now", text: "What slows you down", items: ["Features no user asked for", "Settings for every case", "Scaling for millions on day one", "A redesign before launch"], tone: "bg-white text-black", line: "border-black/15" },
];

const stages = [
  { title: "Idea", text: "We test the idea with a clickable prototype before you spend on code." },
  { title: "MVP", text: "We build a real product with the core features, ready for your first users." },
  { title: "First customers", text: "We read the feedback and analytics with you and release improvements every two weeks." },
  { title: "Growth", text: "We add billing, teams and integrations, and prepare the infrastructure for the load." },
];

export default function Startups({ industry }: { industry: Industry }) {
  const heights = ["lg:pt-52", "lg:pt-36", "lg:pt-20", "lg:pt-6"];
  return (
    <>
      <section
        data-no-reveal
        className="overflow-hidden text-black [&>header]:bg-transparent"
        style={{ background: "radial-gradient(rgba(6,26,26,0.16) 1.2px, transparent 1.2px) 0 0 / 26px 26px, #f3f5ee" }}
      >
        <Navbar theme="light" />
        <div className="container-x pb-16 pt-8 lg:pb-24 lg:pt-14">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
            <h1 className={`rise ${h1}`}>From idea to first users in 12 weeks</h1>
            <div>
              <p className="rise rise-2 max-w-[46ch] text-lg leading-relaxed text-black/75">
                Tribicx helps founders cut an idea down to what matters, build it well and launch it. Most MVPs take 8 to 12 weeks.
              </p>
              <Actions light className="mt-8" />
            </div>
          </div>

          {/* The plan */}
          <div className="rise rise-4 mt-14 rounded-[28px] border border-black/12 bg-white p-5 shadow-[0_40px_80px_-50px_rgba(6,26,26,0.5)] sm:p-8 lg:mt-20">
            <div aria-hidden="true" className="flex justify-between border-b border-black/12 pb-3 text-base text-black/65">
              <span>Week 1</span><span>Week 4</span><span>Week 8</span><span>Week 12</span>
            </div>
            <ul className="mt-5 grid gap-3">
              {plan.map((p) => (
                <li key={p.name} className="relative">
                  <span
                    className={`flex min-h-[52px] w-fit items-center rounded-xl px-4 py-2 text-base font-semibold leading-tight sm:ml-(--start) sm:w-(--length) lg:min-h-[58px] lg:px-6 lg:text-lg ${p.tone}`}
                    style={{ "--start": `${(p.from / 12) * 100}%`, "--length": `${((p.to - p.from) / 12) * 100}%` } as CSSProperties}
                  >
                    {p.name}
                    <span className="sr-only">, weeks {p.from + 1} to {p.to}</span>
                    <span aria-hidden="true" className="ml-3 font-medium opacity-80 sm:hidden">{p.from + 1}–{p.to}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Contribution industry={industry} layout="cards" dark className="bg-[#061a1a]" />

      {/* Scope */}
      <section className="bg-[#eef4f3] text-black">
        <div className={wrap}>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
            <h2 className={h2}>The hardest part is what you leave out</h2>
            <p className="max-w-[52ch] text-lg leading-relaxed text-black/70">
              A small product that does one thing well teaches you more than a large one that arrives late. This is how we sort the list with you.
            </p>
          </div>
          <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-[1.35fr_1fr_1fr]">
            {scope.map((s) => (
              <article key={s.title} className={`rounded-[24px] p-8 lg:p-10 ${s.tone}`}>
                <s.icon size={28} aria-hidden="true" />
                <h3 className="mt-6 text-[30px] font-semibold leading-tight tracking-[-0.025em]">{s.title}</h3>
                <p className="mt-1 text-lg opacity-85">{s.text}</p>
                <ul className="mt-7">
                  {s.items.map((t) => <li key={t} className={`border-t py-4 text-lg leading-snug ${s.line}`}>{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Stages, as stairs */}
      <section className="bg-[#061a1a] text-white">
        <div className={wrap}>
          <h2 className={`max-w-[20ch] ${h2}`}>One team for every stage</h2>
          <ol className="mt-12 grid gap-8 lg:mt-4 lg:grid-cols-4 lg:gap-0">
            {stages.map((s, i) => (
              <li key={s.title} className={heights[i]}>
                <div className="h-full border-t-2 border-accent pt-6 lg:border-l-2 lg:border-l-white/15 lg:px-7 lg:pb-4">
                  <h3 className={`${h3} text-accent`}>{s.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-white/75">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What founders keep */}
      <section className="bg-white text-black">
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
          <div>
            <h2 className={h2}>Your product, your code, your call</h2>
            <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-black/70">
              You see a working demo every two weeks and decide what comes next. Once the project is paid for, all code, designs and assets belong to you, so you can hire your own team whenever you are ready.
            </p>
          </div>
          <Photo name="startups-team" alt="Team planning around a table, seen from above" sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] rounded-[28px]" />
        </div>
      </section>

      <Work industry={industry} layout="feature" />
    </>
  );
}
