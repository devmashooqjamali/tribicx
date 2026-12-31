import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { Industry } from "../../lib/industries";
import type { IndustrySystem } from "../../lib/industrySystems";
import { projects } from "../../lib/projects";
import { standardsByName } from "../../lib/standards";
import Navbar from "../Navbar";
import { darkBg, ease, h2 } from "../service/styles";
import { Actions, Backdrop, backdropPad, h1, h3, Photo, wrap } from "./parts";
import { Dashboard, Phone } from "./screens";

/* The sections of the industry pages. Which ones a page uses, their look and their order are set in industrySystems.ts. */

type Props = { industry: Industry; system: IndustrySystem };

const facts = [
  { value: "50+", label: "Growing brands trust us" },
  { value: String(projects.length), label: "Projects in our portfolio" },
  { value: "2 weeks", label: "Between working demos" },
  { value: "1 team", label: "For design, code and launch" },
];

function Facts({ light }: { light: boolean }) {
  return (
    <dl className={`container-x grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4 lg:py-14 ${light ? "" : "text-white"}`}>
      {facts.map((f) => (
        <div key={f.label} className="flex flex-col-reverse justify-end gap-1.5 pr-4">
          <dt className={`text-base ${light ? "text-black/70" : "text-white/75"}`}>{f.label}</dt>
          <dd className="text-[32px] font-semibold leading-none tracking-[-0.03em] lg:text-[48px]">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** What the page is about: a title that names the software, and people using it at work */
export function Hero({ system }: { system: IndustrySystem }) {
  const { title, text, layout, photo, alt, position } = system.hero;
  const lead = "rise rise-2 max-w-[48ch] text-lg leading-relaxed";

  if (layout === "cover") {
    return (
      <section data-no-reveal className="bg-[#041111] text-white">
        <div className="relative isolate flex min-h-[640px] flex-col overflow-hidden lg:min-h-[760px]">
          <Photo name={photo} alt={alt} sizes="(min-width: 1024px) 72vw, 100vw" preload className="absolute! inset-0 -z-10 lg:left-[28%]" imageClass={position} />
          {/* The photo fades into the dark side with the text, so the people and screens stay clear */}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#041111] from-25% via-[#041111]/70 via-55% to-[#041111]/25 lg:left-[27%] lg:bg-gradient-to-r lg:from-[#041111] lg:from-3% lg:via-[#041111]/35 lg:via-35% lg:to-[#041111]/10" />
          <Navbar theme="transparent" />
          <div className="container-x mt-auto pb-12 pt-80 lg:pb-20 lg:pt-48">
            <h1 className={`rise max-w-[14ch] ${h1}`}>{title}</h1>
            <p className={`${lead} mt-6 text-white/90`}>{text}</p>
            <Actions className="mt-9" />
          </div>
        </div>
        <Facts light={false} />
      </section>
    );
  }

  if (layout === "split") {
    return (
      <section data-no-reveal className="overflow-hidden bg-[#e3f1ef] text-black [&>header]:bg-transparent">
        <Navbar theme="light" />
        <div className="grid lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div className="px-5 pb-12 pt-8 md:px-10 lg:py-16 lg:pl-20 lg:pr-14">
            <h1 className="rise text-balance text-[42px] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-[56px] xl:text-[68px]">{title}</h1>
            <p className={`${lead} mt-7 text-black/75`}>{text}</p>
            <Actions light className="mt-9" />
          </div>
          <Photo name={photo} alt={alt} sizes="(min-width: 1024px) 52vw, 100vw" preload className="rise rise-3 h-[340px] sm:h-[460px] lg:h-[640px] lg:rounded-l-[40px]" imageClass={position} />
        </div>
        <Facts light />
      </section>
    );
  }

  return (
    <section data-no-reveal className="bg-white text-black">
      <Navbar theme="light" />
      <div className="container-x pt-8 lg:pt-14">
        <div className="grid gap-7 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <h1 className={`rise ${h1}`}>{title}</h1>
          <div>
            <p className={`${lead} text-black/75`}>{text}</p>
            <Actions light className="mt-8" />
          </div>
        </div>
        <Photo name={photo} alt={alt} sizes="100vw" preload className="rise rise-4 mt-12 h-[320px] rounded-[28px] sm:h-[460px] lg:mt-16 lg:h-[600px]" imageClass={position} />
      </div>
      <Facts light />
    </section>
  );
}

/** Six systems, each with a link to the service behind it: as cards, as cards on black, or as a list */
export function Builds({ industry, system, look }: Props & { look: "cards" | "list" | "dark" }) {
  const dark = look === "dark";
  const list = look === "list";
  const mark = dark ? "text-accent" : "text-[#0d7a76]";
  const shell = list
    ? "gap-5 border-t border-black/15 py-8 lg:grid lg:grid-cols-[1fr_1.1fr] lg:gap-10 lg:py-10"
    : `flex-col rounded-[22px] p-7 lg:p-9 ${dark ? "bg-[#0d2b29]" : "bg-white"}`;
  return (
    <section className={dark ? "relative isolate bg-[#041111] text-white" : list ? "bg-white text-black" : "bg-[#eef3f3] text-black"}>
      {dark && <Backdrop name={`${industry.slug}/builds`} />}
      <div className={`${wrap} ${dark ? backdropPad : ""}`}>
        <h2 className={`max-w-[20ch] ${h2}`}>{system.buildsHeading}</h2>
        <ul className={`mt-12 grid lg:mt-16 ${list ? "gap-x-16 xl:grid-cols-2" : "gap-4 sm:grid-cols-2 lg:gap-5 xl:grid-cols-3"}`}>
          {system.builds.map((b) => (
            <li key={b.title} className="flex">
              <Link href={`/services/${b.service}`} className={`group flex w-full ${list ? "flex-col" : ""} ${shell} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d7a76]`}>
                <div>
                  <h3 className={`flex items-start justify-between gap-4 text-[26px] font-semibold leading-tight tracking-[-0.02em] transition-colors ${dark ? "group-hover:text-accent" : "group-hover:text-[#0d7a76]"}`}>
                    {b.title}
                    <ArrowUpRight size={24} aria-hidden="true" className={`mt-1 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${mark} ${ease}`} />
                  </h3>
                  <span className={`mt-3 block text-lg leading-relaxed ${dark ? "text-white/80" : "text-black/70"}`}>{b.text}</span>
                </div>
                <span className={list ? "block" : "mt-auto block pt-6"}>
                  {b.items.map((item) => (
                    <span key={item} className={`flex items-center gap-3 py-3 text-base ${list ? "py-2!" : dark ? "border-t border-white/15" : "border-t border-black/10"}`}>
                      <Check size={18} strokeWidth={2.4} aria-hidden="true" className={`shrink-0 ${mark}`} />{item}
                    </span>
                  ))}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The software itself: a dashboard with its mobile app in front. Under the text on dark, beside it on light. */
export function Showcase({ industry, system, dark }: Props & { dark: boolean }) {
  const { heading, text, points } = system.showcase;
  const shadow = "shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)]";
  const list = (
    <ul className={dark ? "mt-12 grid gap-x-10 md:grid-cols-3" : "mt-9"}>
      {points.map((p) => (
        <li key={p} className={`flex gap-4 border-t py-5 text-lg leading-snug ${dark ? "border-white/20" : "border-black/15"}`}>
          <Check size={22} strokeWidth={2.4} aria-hidden="true" className={`mt-0.5 shrink-0 ${dark ? "text-accent" : "text-[#0d7a76]"}`} />{p}
        </li>
      ))}
    </ul>
  );
  return (
    <section className={`overflow-hidden ${dark ? "text-white" : "bg-white text-black"}`} style={dark ? { background: darkBg } : undefined}>
      <div className={`${wrap} ${dark ? "" : "xl:grid xl:grid-cols-[1fr_1.5fr] xl:items-center xl:gap-16"}`}>
        <div className={dark ? "grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20" : ""}>
          <h2 className={h2}>{heading}</h2>
          <p className={`max-w-[52ch] text-lg leading-relaxed ${dark ? "text-white/80" : "mt-6 text-black/70"}`}>{text}</p>
          {!dark && list}
        </div>
        {/* On a phone the dashboard is larger than the screen and is cut at the right, so its text stays readable */}
        <figure data-reveal className={`relative mt-12 ${dark ? "lg:mt-16" : "xl:mt-0 xl:-mr-28"}`}>
          <div className="relative pb-32 sm:pb-14">
            <div className="w-[190%] sm:w-full lg:w-[calc(100%-90px)]">
              <Dashboard slug={industry.slug} tone={dark ? "light" : "dark"} className={shadow} />
            </div>
            <Phone phone={system.phone} className={`absolute! bottom-0 right-0 origin-bottom-right max-sm:scale-[0.82] ${shadow} ${dark ? "" : "xl:right-10 xl:scale-[0.8]"}`} />
          </div>
          <figcaption className={`mt-5 text-base ${dark ? "text-white/70" : "text-black/65"}`}>Example screens of the software we build.</figcaption>
        </figure>
        {dark && list}
      </div>
    </section>
  );
}

export function Standards({ industry, system }: Props) {
  const { heading, text, names } = system.standards;
  return (
    <section className="relative isolate text-white" style={{ background: darkBg }}>
      <Backdrop name={`${industry.slug}/standards`} />
      <div className={`${wrap} ${backdropPad}`}>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
          <h2 className={h2}>{heading}</h2>
          <p className="max-w-[56ch] text-lg leading-relaxed text-white/80">{text} They are not certifications we hold. When you need a formal audit, we prepare the product for it.</p>
        </div>
        <ul className={`mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:gap-y-14 ${names.length === 8 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {names.map((name) => {
            const { icon: Icon, how } = standardsByName[name];
            return (
              <li key={name}>
                <span className="grid h-16 w-16 place-items-center rounded-full bg-accent/12 text-accent"><Icon size={30} strokeWidth={1.5} aria-hidden="true" /></span>
                <h3 className={`mt-5 ${h3}`}>{name}</h3>
                <p className="mt-2 max-w-[36ch] text-base leading-relaxed text-white/75">{how}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const steps = [
  { title: "Understand", text: "We learn how your team works today, agree on the scope and give you a price and timeline in writing." },
  { title: "Prototype", text: "You click through the main screens before we write code, so changes are still quick and cheap." },
  { title: "Build", text: "We work in two-week sprints. Each one ends with a working demo you can test." },
  { title: "Launch and improve", text: "We release, train your team and keep improving the system with real feedback." },
];

export function Approach({ industry }: { industry: Industry }) {
  return (
    <section className="bg-white text-black">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.9fr] lg:gap-20`}>
        <h2 className={h2}>How your {industry.title.includes("SaaS") ? "product" : "system"} gets built</h2>
        <ol className="grid gap-x-10 sm:grid-cols-2">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-black/15 py-8">
              <h3 className={`flex gap-3 ${h3}`}><span className="text-[#0d7a76]">{i + 1}.</span>{s.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-black/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
