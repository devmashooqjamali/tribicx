import Image from "next/image";
import type { ServiceView } from "../ServicePageView";
import { darkBg, h2, pad, section } from "./styles";

type Props = { view: ServiceView; variant: "cards" | "columns" | "split" };

export default function Challenges({ view, variant }: Props) {
  const { heading, intro, items } = view.challenges;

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
