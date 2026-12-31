import { ArrowRight } from "lucide-react";
import type { Industry } from "../../lib/industries";
import { h2 } from "../service/styles";
import { Backdrop, backdropPad, h3, wrap } from "./parts";

type Props = { industry: Industry; layout: "rows" | "cards" | "side"; dark?: boolean; className?: string };

/** Why we work in this industry, and what we do about its everyday problems. The text is in industries.ts. */
export default function Contribution({ industry, layout, dark = false, className = "bg-white" }: Props) {
  const { heading, purpose, problems } = industry.contribution;
  const soft = dark ? "text-white/75" : "text-black/70";
  const mark = dark ? "text-accent" : "text-[#0d7a76]";
  const line = dark ? "border-white/15" : "border-black/12";
  const title = <h2 className={h2}>{heading}</h2>;
  const intro = <p className={`max-w-[56ch] text-lg leading-relaxed ${soft}`}>{purpose}</p>;

  return (
    <section className={`${className} ${dark ? "relative isolate text-white" : "text-black"}`}>
      {dark && <Backdrop name={`${industry.slug}/problems`} />}
      {layout === "side" ? (
        <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-24`}>
          <div className="lg:sticky lg:top-16 lg:self-start">
            {title}
            <div className="mt-6">{intro}</div>
          </div>
          <ul>
            {problems.map((p) => (
              <li key={p.problem} className={`border-t py-8 first:border-t-0 first:pt-0 last:pb-0 lg:py-10 ${line}`}>
                <h3 className="text-[26px] font-semibold leading-tight tracking-[-0.02em] lg:text-[32px]">{p.problem}</h3>
                <p className={`mt-4 max-w-[54ch] text-lg leading-relaxed ${soft}`}>{p.work}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className={`${wrap} ${dark ? backdropPad : ""}`}>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
            {title}
            {intro}
          </div>
          {layout === "rows" ? (
            <ul className={`mt-12 border-b lg:mt-16 ${line}`}>
              {problems.map((p) => (
                <li key={p.problem} className={`grid gap-4 border-t py-8 lg:grid-cols-[1fr_24px_1.1fr] lg:items-center lg:gap-10 lg:py-10 ${line}`}>
                  <h3 className={`max-w-[26ch] ${h3}`}>{p.problem}</h3>
                  <ArrowRight size={24} strokeWidth={1.8} aria-hidden="true" className={`rotate-90 lg:rotate-0 ${mark}`} />
                  <p className={`max-w-[56ch] text-lg leading-relaxed ${soft}`}>{p.work}</p>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-5">
              {problems.map((p) => (
                <li key={p.problem} className={`flex flex-col rounded-[24px] p-7 lg:p-9 ${dark ? "border border-white/12 bg-white/[0.05]" : "bg-[#eef3f3]"}`}>
                  <h3 className={`${h3} lg:min-h-[3.75em]`}>{p.problem}</h3>
                  <p className={`mt-5 border-t pt-5 text-lg leading-relaxed ${line} ${soft}`}>{p.work}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
