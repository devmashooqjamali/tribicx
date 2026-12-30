import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceDesign } from "../lib/serviceDesigns";
import ButtonArrow from "./ButtonArrow";
import HeroFade from "./HeroFade";
import Navbar from "./Navbar";
import HeroArt, { TitleFrame } from "./service/HeroArt";

/*
  Hero for service pages and the other inner pages: a large title, the intro and two
  buttons, all centred. Below, on a service's own page, a drawing of what we
  build (service/HeroArt.tsx); on other pages the sub-services, the current one
  marked. The tone and the style of the links come from serviceDesigns.ts.
*/

type HeroAction = { label: string; href: string };
export type HeroLink = { name: string; text: string; href: string; current?: boolean };

type Props = {
  /** Name of the group the links belong to, read out by screen readers: "<service> services" */
  service?: string;
  /** Full name for the links, when they are not services */
  linksLabel?: string;
  title: string;
  intro: string;
  links?: HeroLink[];
  /** The two buttons. The first one is filled. Pass an empty list for none. */
  actions?: HeroAction[];
  design?: ServiceDesign["hero"];
  /** Slug of the service whose drawing is shown in place of the links */
  art?: string;
};

const glow = "radial-gradient(ellipse 60% 70% at 50% 0%, rgba(13,122,118,0.30) 0%, rgba(13,122,118,0) 70%)";
const base = "linear-gradient(180deg, #041111 0%, #061a1a 100%)";
const gridLines =
  "linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px) 0 0 / 72px 72px, linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px) 0 0 / 72px 72px";

const defaultActions: HeroAction[] = [
  { label: "Start Your Project", href: "/contact#contact-form" },
  { label: "Book a Strategy Call", href: "/schedule-meeting" },
];

export const backgrounds = {
  dark: `${glow}, ${base}`,
  grid: `${gridLines}, ${glow}, ${base}`,
  // Light from below, behind the drawing
  rise: `radial-gradient(ellipse 65% 60% at 50% 100%, rgba(13,122,118,0.6) 0%, rgba(13,122,118,0) 100%), ${base}`,
  // Light from the two upper corners
  corners: `radial-gradient(ellipse 45% 75% at 0% 0%, rgba(13,122,118,0.5) 0%, rgba(13,122,118,0) 100%), radial-gradient(ellipse 45% 75% at 100% 0%, rgba(13,122,118,0.5) 0%, rgba(13,122,118,0) 100%), ${base}`,
  light: "radial-gradient(ellipse 70% 80% at 50% 0%, #cfe7e5 0%, rgba(207,231,229,0) 75%), #f4f8f8",
  framed: `${glow}, ${base}`,
  white: "#ffffff",
};

export default function ServiceHero({ service, linksLabel = `${service} services`, title, intro, links = [], actions = defaultActions, art, design = { tone: "dark", links: "row" } }: Props) {
  const { tone } = design;
  // Dark text on a light background
  const light = tone === "light" || tone === "white";
  const framed = tone === "framed";

  const heading = (
    <h1 className="hero-heading text-balance text-[42px] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-[56px] lg:text-[64px] xl:text-[76px]">
      {title}
    </h1>
  );

  const content = (
    <>
      <HeroFade className={`mx-auto max-w-[60rem] text-center ${design.frame === "selection" ? "pt-16 lg:pt-20" : "pt-6 lg:pt-12"}`}>
        {design.frame ? <TitleFrame kind={design.frame}>{heading}</TitleFrame> : heading}
        <p className={`rise rise-2 mx-auto mt-7 max-w-[54ch] text-base leading-relaxed sm:text-lg ${light ? "text-black/70" : "text-white/70"}`}>
          {intro}
        </p>
        {actions.length > 0 && (
          <div className="rise rise-3 mt-10 flex flex-wrap items-center justify-center gap-3.5">
            {actions.map(({ label, href }, i) => (
              <Link
                key={href}
                href={href}
                className={`inline-flex h-[52px] items-center gap-2 rounded-lg px-6 text-[15px] font-medium ${
                  i === 0
                    ? "btn-gradient text-white"
                    : `btn-outline border ${light ? "border-black/50 text-black hover:text-white" : "border-white/70 text-white"}`
                }`}
              >
                {label} <ButtonArrow />
              </Link>
            ))}
          </div>
        )}
      </HeroFade>
      {!art && links.length > 0 && <HeroLinks label={linksLabel} links={links} style={design.links} light={light} />}
    </>
  );

  if (framed) {
    return (
      <section className="bg-white text-black">
        <Navbar theme="light" />
        <div className="px-3 pb-3 sm:px-5 sm:pb-5">
          <div className="overflow-hidden rounded-[28px] text-white lg:rounded-[36px]" style={{ background: backgrounds.framed }}>
            <div className={`px-5 pt-8 md:px-10 lg:px-[60px] ${art ? "" : "pb-10 lg:pb-12"}`}>
              {content}
              {art && <HeroArt slug={art} />}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`relative overflow-hidden ${light ? "text-black" : "text-white"}`} style={{ background: backgrounds[tone] }}>
      {/* The light bar is white; over a tinted hero it is clear */}
      <div className={light ? "[&>header]:bg-transparent" : undefined}>
        <Navbar theme={light ? "light" : "transparent"} />
      </div>
      <div className={`container-x pt-8 ${art ? "" : "pb-10 lg:pb-12"}`}>{content}</div>
      {art && <HeroArt slug={art} />}
    </section>
  );
}

function HeroLinks({ label, links, style, light }: { label: string; links: HeroLink[]; style: ServiceDesign["hero"]["links"]; light: boolean }) {
  const current = light ? "text-[#0b5f5c]" : "text-accent";
  const muted = light ? "text-black/65" : "text-white/65";

  if (style === "pills") {
    return (
      <nav aria-label={label} className="rise rise-4 mt-12 lg:mt-16">
        <ul className="flex flex-wrap justify-center gap-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={l.current ? "page" : undefined}
                className={`inline-flex rounded-full border px-5 py-2.5 text-base font-medium transition-colors duration-300 ${
                  l.current
                    ? light ? "border-[#0d7a76] bg-[#0d7a76] text-white" : "border-accent bg-accent text-[#041111]"
                    : light ? "border-black/20 bg-white hover:border-[#0d7a76]" : "border-white/25 bg-white/[0.06] hover:border-white"
                }`}
              >
                {l.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  if (style === "cards") {
    return (
      <nav aria-label={label} className="rise rise-4 mt-12 lg:mt-14">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={l.current ? "page" : undefined}
                className={`block h-full rounded-2xl border p-5 transition-colors duration-300 lg:p-6 ${
                  light
                    ? `bg-white hover:border-[#0d7a76] ${l.current ? "border-[#0d7a76]" : "border-black/10"}`
                    : `bg-white/[0.07] hover:bg-white/[0.13] ${l.current ? "border-accent" : "border-white/15"}`
                }`}
              >
                <span className={`block text-[17px] font-medium leading-snug ${l.current ? current : ""}`}>{l.name}</span>
                <span className={`mt-1.5 block text-sm leading-relaxed ${light ? muted : "text-white/75"}`}>{l.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  const numbered = style === "numbered";
  const lines = light ? "border-black/15 hover:border-black/60" : "border-white/15 hover:border-white/60";
  return (
    <nav aria-label={label} className="rise rise-4 mt-12 lg:mt-14">
      <ul className={`-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-px overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:grid ${links.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"} sm:overflow-visible sm:px-0 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none`}>
        {links.map((l, i) => (
          <li key={l.href} className="w-[78%] shrink-0 snap-start sm:w-auto">
            <Link
              href={l.href}
              aria-current={l.current ? "page" : undefined}
              className={`group flex h-full gap-6 border-t py-5 pr-6 transition-colors duration-300 ${numbered ? "" : "flex-col justify-between"} ${
                l.current ? (light ? "border-[#0d7a76]" : "border-accent") : lines
              }`}
            >
              {numbered && <span className={`text-3xl font-semibold leading-none ${current}`}>{i + 1}</span>}
              <span>
                <span className={`block text-[17px] font-medium leading-snug ${l.current ? current : ""}`}>{l.name}</span>
                <span className={`mt-1.5 block text-sm leading-relaxed ${muted}`}>{l.text}</span>
              </span>
              {!numbered && (
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className={`transition-[translate,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                    l.current ? current : light ? "text-black/40 group-hover:text-black" : "text-white/35 group-hover:text-white"
                  }`}
                />
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
