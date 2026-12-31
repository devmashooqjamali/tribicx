import type { CSSProperties } from "react";
import { Check, Clock, X } from "lucide-react";
import { h2 } from "../service/styles";
import { Backdrop, backdropPad, wrap } from "./parts";

/* Startups: a 12-week plan, then what to build now, later and not at all. */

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

export default function Startups() {
  return (
    <>
      {/* The plan */}
      <section className="relative isolate bg-[#061a1a] text-white">
        <Backdrop name="industries/startups-saas/workflow" imageClass="object-[50%_35%]" />
        <div className={`${wrap} ${backdropPad}`}>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
            <h2 className={h2}>From idea to first users in 12 weeks</h2>
            <p className="max-w-[52ch] text-lg leading-relaxed text-white/80">Most MVPs take 8 to 12 weeks. This is how the weeks are usually shared out.</p>
          </div>
          <div className="mt-12 rounded-[28px] bg-white p-5 text-black shadow-[0_40px_80px_-50px_rgba(6,26,26,0.5)] sm:p-8 lg:mt-16">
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

      {/* Scope */}
      <section className="bg-white text-black">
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
    </>
  );
}
