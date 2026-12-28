import Image from "next/image";
import { featureIcon } from "../../lib/featureIcons";
import type { ServiceView } from "../ServicePageView";
import { darkBg, h2, pad, section } from "./styles";

type Props = { view: ServiceView; variant: "ruled" | "dark" | "columns" | "around" };

export default function Features({ view, variant }: Props) {
  const { heading, intro, items } = view.features;
  const dark = variant === "dark";
  const muted = dark ? "text-white/70" : "text-black/70";
  const icon = (f: (typeof items)[number], size: number) => {
    const Icon = f.icon ?? featureIcon(f.title);
    return <Icon size={size} strokeWidth={1.6} aria-hidden="true" />;
  };

  // The photo stands in the middle with half of the features on each side
  if (variant === "around") {
    const half = Math.ceil(items.length / 2);
    const side = (list: typeof items, className: string) => (
      <ul className={`grid content-between gap-y-10 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-1 ${className}`}>
        {list.map((f) => (
          <li key={f.title}>
            <span className="text-[#0d7a76]">{icon(f, 28)}</span>
            <h3 className="mt-4 text-xl font-semibold leading-tight">{f.title}</h3>
            <p className={`mt-2 max-w-[34ch] text-base leading-relaxed ${muted}`}>{f.text}</p>
          </li>
        ))}
      </ul>
    );
    return (
      <section id="features" className={`${section} bg-white text-black`}>
        <div className={`container-x ${pad}`}>
          <div className="mx-auto max-w-[860px] text-center">
            <h2 className={h2}>{heading}</h2>
            {intro && <p className={`mx-auto mt-6 max-w-[58ch] text-lg leading-relaxed ${muted}`}>{intro}</p>}
          </div>
          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[1fr_1.35fr_1fr] lg:gap-14">
            {side(items.slice(0, half), "")}
            <div className="relative order-first min-h-[300px] overflow-hidden rounded-[28px] lg:order-none lg:min-h-[640px]">
              <Image src={view.photos?.detail ?? view.banner.image} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            {side(items.slice(half), "")}
          </div>
        </div>
      </section>
    );
  }

  if (variant === "columns") {
    return (
      <section id="features" className={`${section} bg-white text-black`}>
        <div className={`container-x ${pad}`}>
          <h2 className={`max-w-[20ch] ${h2}`}>{heading}</h2>
          {intro && <p className={`mt-6 max-w-[60ch] text-lg leading-relaxed ${muted}`}>{intro}</p>}
          <ul className="mt-12 grid gap-x-16 border-b border-black/12 lg:mt-16 lg:grid-cols-2">
            {items.map((f) => (
              <li key={f.title} className="grid grid-cols-[32px_1fr] gap-5 border-t border-black/12 py-7">
                <span className="pt-0.5 text-[#0d7a76]">{icon(f, 26)}</span>
                <div>
                  <h3 className="text-xl font-semibold leading-tight">{f.title}</h3>
                  <p className={`mt-2 text-base leading-relaxed ${muted}`}>{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section id="features" className={`${section} ${dark ? "text-white" : "bg-white text-black"}`} style={dark ? { background: darkBg } : undefined}>
      <div className={`container-x ${pad}`}>
        <div className={dark ? "mx-auto max-w-[860px] text-center" : "grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20"}>
          <h2 className={h2}>{heading}</h2>
          {intro && <p className={`max-w-[58ch] text-lg leading-relaxed ${dark ? "mx-auto mt-6" : ""} ${muted}`}>{intro}</p>}
        </div>
        <ul className={`mt-12 grid sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 ${dark ? "gap-4" : "gap-x-8 gap-y-10"}`}>
          {items.map((f) => (
            <li key={f.title} className={dark ? "rounded-[20px] border border-white/12 bg-white/[0.04] p-7" : "border-t-2 border-[#0d7a76] pt-6"}>
              <span className={dark ? "text-accent" : "text-[#0d7a76]"}>{icon(f, 28)}</span>
              <h3 className="mt-6 text-xl font-semibold leading-tight">{f.title}</h3>
              <p className={`mt-3 text-[15px] leading-relaxed ${muted}`}>{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
