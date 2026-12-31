import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, type LucideIcon } from "lucide-react";
import { projects } from "../lib/projects";
import Navbar from "./Navbar";
import { darkBg, ease, h2 } from "./service/styles";
import { Backdrop, backdropPad, h1, h3, Photo, wrap } from "./industries/parts";

/* The sections that the industry pages and the company pages share. They only hold the look; each page brings its own text. */

export type Item = { title: string; text: string };

const pageFacts = [
  { value: "50+", label: "Growing brands trust us" },
  { value: String(projects.length), label: "Projects in our portfolio" },
  { value: "2 weeks", label: "Between working demos" },
  { value: "1 team", label: "For design, code and launch" },
];

type HeroProps = {
  title: string;
  text: string;
  /** Photo in public/assets/img, without .webp */
  photo: string;
  alt: string;
  /** Extra classes for the photo, such as its position */
  position?: string;
  facts?: { value: string; label: string }[];
  /** The buttons */
  children: ReactNode;
};

/** Dark hero with a photo that fades into the text on the left, and four facts below */
export function PageHero({ title, text, photo, alt, position, facts = pageFacts, children }: HeroProps) {
  return (
    <section data-no-reveal className="bg-[#041111] text-white">
      <div className="relative isolate flex min-h-[640px] flex-col overflow-hidden lg:min-h-[760px]">
        <Photo name={photo} alt={alt} sizes="(min-width: 1024px) 72vw, 100vw" preload className="absolute! inset-0 -z-10 lg:left-[28%]" imageClass={position} />
        {/* The photo fades into the dark side with the text, so the people and screens stay clear */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#041111] from-25% via-[#041111]/70 via-55% to-[#041111]/25 lg:left-[27%] lg:bg-gradient-to-r lg:from-[#041111] lg:from-3% lg:via-[#041111]/35 lg:via-35% lg:to-[#041111]/10" />
        <Navbar theme="transparent" />
        <div className="container-x mt-auto pb-12 pt-80 lg:pb-20 lg:pt-48">
          <h1 className={`rise max-w-[14ch] ${h1}`}>{title}</h1>
          <p className="rise rise-2 mt-6 max-w-[48ch] text-lg leading-relaxed text-white/90">{text}</p>
          {children}
        </div>
      </div>
      <dl className="container-x grid grid-cols-2 gap-y-8 py-10 text-white lg:grid-cols-4 lg:py-14">
        {facts.map((f) => (
          <div key={f.label} className="flex flex-col-reverse justify-end gap-1.5 pr-4">
            <dt className="text-base text-white/75">{f.label}</dt>
            <dd className="text-[32px] font-semibold leading-none tracking-[-0.03em] lg:text-[48px]">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Heading and text that stay in view on the left, a list of points on the right */
export function SideList({ heading, text, items }: { heading: string; text: string; items: Item[] }) {
  return (
    <section className="bg-white text-black">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-24`}>
        <div className="lg:sticky lg:top-16 lg:self-start">
          <h2 className={h2}>{heading}</h2>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-black/70">{text}</p>
        </div>
        <ul>
          {items.map((p) => (
            <li key={p.title} className="border-t border-black/12 py-8 first:border-t-0 first:pt-0 last:pb-0 lg:py-10">
              <h3 className="text-[26px] font-semibold leading-tight tracking-[-0.02em] lg:text-[32px]">{p.title}</h3>
              <p className="mt-4 max-w-[54ch] text-lg leading-relaxed text-black/70">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Two columns of offers, each with a checklist. With `href` the whole row is a link. */
export function Offers({ heading, items }: { heading: string; items: (Item & { items: string[]; href?: string })[] }) {
  const row = "flex w-full flex-col gap-5 border-t border-black/15 py-8 lg:grid lg:grid-cols-[1fr_1.1fr] lg:gap-10 lg:py-10";
  return (
    <section className="bg-white text-black">
      <div className={wrap}>
        <h2 className={`max-w-[20ch] ${h2}`}>{heading}</h2>
        <ul className="mt-12 grid gap-x-16 lg:mt-16 xl:grid-cols-2">
          {items.map((b) => {
            const content = (
              <>
                <div>
                  <h3 className="flex items-start justify-between gap-4 text-[26px] font-semibold leading-tight tracking-[-0.02em] transition-colors group-hover:text-[#0d7a76]">
                    {b.title}
                    {b.href && <ArrowUpRight size={24} aria-hidden="true" className={`mt-1 shrink-0 text-[#0d7a76] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${ease}`} />}
                  </h3>
                  <span className="mt-3 block text-lg leading-relaxed text-black/70">{b.text}</span>
                </div>
                <span className="block">
                  {b.items.map((item) => (
                    <span key={item} className="flex items-center gap-3 py-2 text-base">
                      <Check size={18} strokeWidth={2.4} aria-hidden="true" className="shrink-0 text-[#0d7a76]" />{item}
                    </span>
                  ))}
                </span>
              </>
            );
            return (
              <li key={b.title} className="flex">
                {b.href ? (
                  <Link href={b.href} className={`group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d7a76] ${row}`}>{content}</Link>
                ) : (
                  <div className={row}>{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Dark section for something to look at, such as a drawn screen, with three points below */
export function ShowcaseSection({ heading, text, points, children }: { heading: string; text: string; points: string[]; children: ReactNode }) {
  return (
    <section className="overflow-hidden text-white" style={{ background: darkBg }}>
      <div className={wrap}>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
          <h2 className={h2}>{heading}</h2>
          <p className="max-w-[52ch] text-lg leading-relaxed text-white/80">{text}</p>
        </div>
        {children}
        <ul className="mt-12 grid gap-x-10 md:grid-cols-3">
          {points.map((p) => (
            <li key={p} className="flex gap-4 border-t border-white/20 py-5 text-lg leading-snug">
              <Check size={22} strokeWidth={2.4} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />{p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type GridItem = Item & { icon: LucideIcon; href?: string };

/** Points with icons on a dark section, under a photo */
export function IconGrid({ heading, text, photo, imageClass, items }: { heading: string; text: string; photo: string; imageClass?: string; items: GridItem[] }) {
  return (
    <section className="relative isolate text-white" style={{ background: darkBg }}>
      <Backdrop name={photo} imageClass={imageClass} />
      <div className={`${wrap} ${backdropPad}`}>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
          <h2 className={h2}>{heading}</h2>
          <p className="max-w-[56ch] text-lg leading-relaxed text-white/80">{text}</p>
        </div>
        <ul className={`mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:gap-y-14 ${items.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {items.map(({ icon: Icon, title, text, href }) => {
            const content = (
              <>
                <span className="grid h-16 w-16 place-items-center rounded-full bg-accent/12 text-accent"><Icon size={30} strokeWidth={1.5} aria-hidden="true" /></span>
                <h3 className={`mt-5 ${h3} ${href ? "transition-colors group-hover:text-accent" : ""}`}>{title}</h3>
                <p className="mt-2 max-w-[36ch] text-base leading-relaxed text-white/75">{text}</p>
              </>
            );
            return <li key={title}>{href ? <Link href={href} className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">{content}</Link> : content}</li>;
          })}
        </ul>
      </div>
    </section>
  );
}

/** Four or five steps along one line, on a dark section under a photo */
export function Journey({ heading, text, photo, imageClass, items }: { heading: string; text: string; photo: string; imageClass?: string; items: Item[] }) {
  return (
    <section className="relative isolate bg-[#061a1a] text-white">
      <Backdrop name={photo} imageClass={imageClass} />
      <div className={`${wrap} ${backdropPad}`}>
        <h2 className={`max-w-[18ch] ${h2}`}>{heading}</h2>
        <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-white/80">{text}</p>
        <ol className={`mt-12 grid gap-0 lg:mt-20 ${items.length === 6 ? "lg:grid-cols-6" : items.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
          {items.map((s, i) => (
            <li key={s.title} className="relative border-l-2 border-accent/35 pb-10 pl-8 last:pb-0 lg:border-l-0 lg:border-t-2 lg:pb-0 lg:pl-0 lg:pr-8 lg:pt-9">
              <span
                aria-hidden="true"
                className={`absolute -left-[11px] top-0 h-5 w-5 rounded-full border-[5px] border-[#061a1a] lg:-top-[11px] lg:left-0 ${i === items.length - 1 ? "bg-white" : "bg-accent"}`}
              />
              <h3 className={h3}>{s.title}</h3>
              <p className="mt-3 max-w-[40ch] text-base leading-relaxed text-white/75">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Numbered steps in two columns beside the heading */
export function NumberedSteps({ heading, items }: { heading: string; items: Item[] }) {
  return (
    <section className="bg-white text-black">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.9fr] lg:gap-20`}>
        <h2 className={h2}>{heading}</h2>
        <ol className="grid gap-x-10 sm:grid-cols-2">
          {items.map((s, i) => (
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

/** A dashboard with its mobile app in front. On a phone the dashboard is larger than the screen and is cut at the right, so its text stays readable. */
export function Screens({ dashboard, phone, caption }: { dashboard: ReactNode; phone: ReactNode; caption: string }) {
  return (
    <figure data-reveal className="relative mt-12 lg:mt-16">
      <div className="relative pb-32 sm:pb-14">
        <div className="w-[190%] sm:w-full lg:w-[calc(100%-90px)]">{dashboard}</div>
        {phone}
      </div>
      <figcaption className="mt-5 text-base text-white/70">{caption}</figcaption>
    </figure>
  );
}
