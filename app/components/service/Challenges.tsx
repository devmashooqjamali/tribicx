import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { ServiceView } from "../ServicePageView";
import { darkBg, h2, pad, section } from "./styles";

type Props = { view: ServiceView; variant: "cards" | "columns" | "split" | "compare" };

/** The first sentence states the problem; the rest is what we do about it */
function problemAndAnswer(text: string) {
  const end = text.search(/\.\s/);
  return end < 0 ? [text, ""] : [text.slice(0, end + 1), text.slice(end + 1).trim()];
}

export default function Challenges({ view, variant: chosen }: Props) {
  const { heading, intro, items } = view.challenges;
  // Sub-service pages state only the problem, so there is nothing to put beside it
  const variant = chosen === "compare" && !items.every((c) => problemAndAnswer(c.text)[1]) ? "cards" : chosen;

  if (variant === "cards") {
    return (
      <section id="challenges" className={`${section} bg-[#f4f8f8] text-black`}>
        <div className={`container-x ${pad}`}>
          <div className="mx-auto max-w-[820px] text-center">
            <h2 className={h2}>{heading}</h2>
            {intro && <p className="mx-auto mt-6 max-w-[58ch] text-lg leading-relaxed text-black/70">{intro}</p>}
          </div>
          <ul className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-6">
            {items.map((c) => (
              <li key={c.title} className="rounded-[22px] bg-white p-8 shadow-[0_20px_50px_-36px_rgba(6,26,26,0.5)] lg:p-10">
                <h3 className="text-balance text-2xl font-semibold leading-tight tracking-[-0.015em]">{c.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-black/70">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  if (variant === "columns") {
    return (
      <section id="challenges" className={`${section} text-white`} style={{ background: darkBg }}>
        <div className={`container-x ${pad}`}>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
            <h2 className={h2}>{heading}</h2>
            {intro && <p className="max-w-[54ch] text-lg leading-relaxed text-white/75">{intro}</p>}
          </div>
          <ul className="mt-12 grid border-t border-white/20 lg:mt-20 lg:grid-cols-3">
            {items.map((c) => (
              <li key={c.title} className="border-b border-white/20 py-9 lg:border-b-0 lg:border-l lg:px-10 lg:first:border-l-0 lg:first:pl-0">
                <h3 className="text-balance text-2xl font-semibold leading-tight tracking-[-0.015em] text-accent lg:text-[28px]">{c.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-white/75">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  // Each problem on the left, joined by an arrow to our answer on the right
  if (variant === "compare") {
    return (
      <section id="challenges" className={`${section} bg-[#f4f8f8] text-black`}>
        <div className={`container-x ${pad}`}>
          <h2 className={`max-w-[18ch] ${h2}`}>{heading}</h2>
          {intro && <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-black/70">{intro}</p>}
          <ul className="mt-12 grid gap-5 lg:mt-16">
            {items.map((c) => {
              const [problem, answer] = problemAndAnswer(c.text);
              return (
                <li key={c.title} className="relative grid overflow-hidden rounded-[24px] lg:grid-cols-2">
                  <div className="bg-white p-8 lg:p-11 lg:pr-16">
                    <h3 className="text-balance text-2xl font-semibold leading-tight tracking-[-0.015em] lg:text-[30px]">{c.title}</h3>
                    <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-black/70">{problem}</p>
                  </div>
                  {answer && (
                    <div className="relative flex items-center p-8 text-white lg:p-11 lg:pl-16" style={{ background: darkBg }}>
                      <span aria-hidden="true" className="absolute -top-6 left-8 grid h-12 w-12 place-items-center rounded-full bg-accent text-[#041111] lg:-left-6 lg:top-1/2 lg:-translate-y-1/2">
                        <ArrowRight size={22} className="rotate-90 lg:rotate-0" />
                      </span>
                      <p className="max-w-[46ch] pt-4 text-lg leading-relaxed text-white/90 lg:pt-0 lg:text-xl">{answer}</p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section id="challenges" className={`${section} bg-white text-black`}>
      <div className={`container-x grid gap-12 lg:grid-cols-2 lg:gap-20 ${pad}`}>
        <div>
          <h2 className={h2}>{heading}</h2>
          {intro && <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-black/70">{intro}</p>}
          <ul className="mt-10">
            {items.map((c) => (
              <li key={c.title} className="border-t border-black/12 py-7">
                <h3 className="text-[22px] font-semibold leading-tight">{c.title}</h3>
                <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-black/70">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative min-h-[320px] overflow-hidden rounded-[28px]">
          <Image src={view.photos?.detail ?? view.banner.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
