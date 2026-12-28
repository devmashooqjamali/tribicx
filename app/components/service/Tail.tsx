import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import type { standardsByName } from "../../lib/standards";
import type { ServiceView } from "../ServicePageView";
import { darkBg, h2, pad, section } from "./styles";

/*
  Layouts for the second half of a service page: the stack, standards,
  questions and the photo banner. The original layouts are in ServicePageView.
*/

export function Tech({ stack, variant }: { stack: string[]; variant: "wall" | "marquee" | "grid" | "sentence" }) {
  // The stack read as one line of text
  if (variant === "sentence") {
    return (
      <section className="bg-[#e6f1f0] text-black">
        <div className="container-x py-16 lg:py-24">
          <h2 className="max-w-[26em] text-balance text-[28px] font-medium leading-[1.3] tracking-[-0.02em] sm:text-[36px] lg:text-[46px]">
            We work with{" "}
            {stack.map((t, i) => (
              <span key={t}>
                {i > 0 && (i === stack.length - 1 ? " and " : ", ")}
                <span className="font-semibold text-[#0b5f5c]">{t}</span>
              </span>
            ))}
            .
          </h2>
        </div>
      </section>
    );
  }

  if (variant === "wall") {
    return (
      <section className="text-white" style={{ background: darkBg }}>
        <div className={`container-x ${pad}`}>
          <h2 className="text-xl font-medium text-white/75">Built with</h2>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 lg:gap-x-14 lg:gap-y-4">
            {stack.map((t) => (
              <li key={t} className="text-[34px] font-semibold leading-[1.15] tracking-[-0.03em] transition-colors duration-300 hover:text-accent sm:text-[48px] lg:text-[68px]">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  if (variant === "marquee") {
    // Three copies per half, so the strip is wider than any screen
    const strip = [...stack, ...stack, ...stack];
    return (
      <section className="overflow-hidden bg-white py-16 text-black lg:py-24">
        <h2 className="container-x text-center text-xl font-medium text-black/70">The tools behind the work</h2>
        <p className="sr-only">{stack.join(", ")}</p>
        <div aria-hidden="true" className="marquee-mask mt-10 overflow-hidden">
          <div className="marquee-track marquee-left flex w-max" style={{ animationDuration: "60s" }}>
            {[...strip, ...strip].map((t, i) => (
              <span key={i} className="whitespace-nowrap px-7 text-[34px] font-semibold leading-tight tracking-[-0.03em] text-[#0b5f5c] lg:px-12 lg:text-[60px]">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white text-black">
      <div className={`container-x ${pad}`}>
        <h2 className={`text-center ${h2}`}>Tools we work with</h2>
        <ul className="mt-12 flex flex-wrap justify-center lg:mt-16">
          {stack.map((t) => (
            <li key={t} className="-ml-px -mt-px grid min-h-[104px] w-1/2 place-items-center border border-black/12 px-3 text-center text-lg font-medium transition-colors duration-300 hover:bg-[#e6f1f0] sm:w-1/3 lg:min-h-[140px] lg:w-1/4 lg:text-[22px]">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type Standard = (typeof standardsByName)[string];

export function Compliance({ items, variant }: { items: Standard[]; variant: "list" | "dark" | "panel" }) {
  const dark = variant === "dark";
  const text = "Security and compliance are planned in from the first sprint. Where a formal audit or certification is needed, we prepare your product and documentation for it.";

  // One solid teal sheet: the text on the left, the standards in two columns
  if (variant === "panel") {
    return (
      <section id="standards" className={`${section} bg-[#f4f8f8]`}>
        <div className={`container-x ${pad}`}>
          <div className="grid gap-12 rounded-[28px] bg-[#0b625f] px-6 py-12 text-white sm:px-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:p-16">
            <div>
              <h2 className={h2}>Compliance planned from day one</h2>
              <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-white/90">{text}</p>
            </div>
            <ul className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
              {items.map((s) => (
                <li key={s.name}>
                  <h3 className="flex items-center gap-3 text-[22px] font-semibold leading-tight">
                    <s.icon size={24} strokeWidth={1.6} aria-hidden="true" className="shrink-0 text-accent" />
                    {s.name}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-white/90">{s.how}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="standards" className={`${section} ${dark ? "text-white" : "bg-white text-black"}`} style={dark ? { background: darkBg } : undefined}>
      <div className={`container-x ${pad} ${dark ? "" : "grid gap-12 lg:grid-cols-12 lg:gap-16"}`}>
        <div className={dark ? "mx-auto max-w-[820px] text-center" : "lg:col-span-4"}>
          <h2 className={h2}>{dark ? "Built to the standards that apply" : "Rules we design around"}</h2>
          <p className={`mt-6 max-w-[58ch] text-lg leading-relaxed ${dark ? "mx-auto text-white/75" : "text-black/70"}`}>{text}</p>
        </div>
        {dark ? (
          <ul className="mt-14 grid gap-x-12 sm:grid-cols-2 lg:mt-20 lg:gap-x-20">
            {items.map((s) => (
              <li key={s.name} className="flex items-start gap-5 border-t border-white/15 py-7">
                <s.icon size={28} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                <div>
                  <h3 className="text-xl font-semibold leading-tight">{s.name}</h3>
                  <p className="mt-2 text-base leading-relaxed text-white/70">{s.how}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="border-b border-black/12 lg:col-span-8">
            {items.map((s) => (
              <li key={s.name} className="grid gap-2 border-t border-black/12 py-6 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:items-baseline sm:gap-8">
                <h3 className="text-2xl font-semibold leading-tight tracking-[-0.015em] text-[#0b5f5c]">{s.name}</h3>
                <p className="text-base leading-relaxed text-black/70">{s.how}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

type Faq = { q: string; a: string };

export function Questions({ faqs, variant, photo }: { faqs: Faq[]; variant: "centered" | "open" | "photo" | "dark"; photo: string }) {
  // Questions beside a photo, or on dark with the heading above
  if (variant === "photo" || variant === "dark") {
    const dark = variant === "dark";
    return (
      <section id="faqs" className={`${section} ${dark ? "text-white" : "bg-[#f4f8f8] text-black"}`} style={dark ? { background: darkBg } : undefined}>
        <div className={`container-x grid gap-10 ${pad} ${dark ? "" : "lg:grid-cols-[1fr_1.4fr] lg:gap-20"}`}>
          {!dark && (
            <div className="relative min-h-[260px] overflow-hidden rounded-[28px] lg:min-h-[520px]">
              <Image src={photo} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          )}
          <div className={dark ? "" : "self-center"}>
            <h2 className={`max-w-[16ch] ${h2}`}>{dark ? "Good questions to ask us" : "What clients ask before we start"}</h2>
            <div className={`mt-10 border-b lg:mt-14 ${dark ? "border-white/20" : "border-black/12"}`}>
              {faqs.map((f) => (
                <details key={f.q} className={`group border-t ${dark ? "border-white/20 py-7 lg:py-9" : "border-black/12 py-6"}`}>
                  <summary className={`flex cursor-pointer list-none items-center justify-between gap-6 font-semibold leading-tight [&::-webkit-details-marker]:hidden ${dark ? "text-[22px] tracking-[-0.015em] lg:text-[32px]" : "text-xl"}`}>
                    {f.q}
                    <Plus size={dark ? 30 : 22} aria-hidden="true" className={`shrink-0 transition-[rotate] duration-300 group-open:rotate-45 ${dark ? "text-accent" : "text-[#0d7a76]"}`} />
                  </summary>
                  <p className={`mt-4 max-w-[65ch] leading-relaxed ${dark ? "text-lg text-white/80" : "text-base text-black/70"}`}>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === "open") {
    return (
      <section id="faqs" className={`${section} bg-white text-black`}>
        <div className={`container-x ${pad}`}>
          <h2 className={`max-w-[18ch] ${h2}`}>Questions we hear first</h2>
          <dl className={`mt-12 grid gap-x-12 gap-y-10 lg:mt-16 lg:gap-x-16 ${faqs.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
            {faqs.map((f) => (
              <div key={f.q} className="border-t-2 border-black pt-6">
                <dt className="text-balance text-2xl font-semibold leading-tight tracking-[-0.015em]">{f.q}</dt>
                <dd className="mt-4 text-base leading-relaxed text-black/70">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    );
  }

  return (
    <section id="faqs" className={`${section} bg-[#f4f8f8] text-black`}>
      <div className={`container-x ${pad}`}>
        <h2 className={`text-center ${h2}`}>Before you get in touch</h2>
        <div className="mx-auto mt-12 grid max-w-[900px] gap-3 lg:mt-16">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-white px-6 py-6 sm:px-8">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold sm:text-xl [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus size={22} aria-hidden="true" className="shrink-0 text-[#0d7a76] transition-[rotate] duration-300 group-open:rotate-45" />
              </summary>
              <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-black/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The service's banner photo with a question and a button to book a call */
export function PhotoBanner({ view }: { view: ServiceView }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#041111] text-white">
      <Image src={view.banner.image} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,17,17,0.9)_0%,rgba(4,17,17,0.72)_50%,rgba(4,17,17,0.35)_100%)]" />
      <div className="container-x py-20 lg:py-28">
        <h2 className={`max-w-[15ch] ${h2}`}>{view.banner.heading}</h2>
        <Link
          href="/schedule-meeting"
          className="mt-9 inline-flex h-[52px] items-center gap-2 rounded-lg bg-white px-6 text-[15px] font-medium text-black transition-colors hover:bg-accent"
        >
          {view.banner.button} <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
