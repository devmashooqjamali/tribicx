import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import ButtonArrow from "./ButtonArrow";
import HeroFade from "./HeroFade";
import Navbar from "./Navbar";
import ParallaxMedia from "./ParallaxMedia";

/*
  Hero for service and sub-service pages: breadcrumb, a large title, the intro
  and two buttons, with the service's photo beside them. It opens from a smaller
  window when the page loads and drifts as you scroll. Below, the service's
  sub-services as a row of links, the current one marked.
*/

type Props = {
  crumbs: { label: string; href?: string }[];
  service: string;
  title: string;
  intro: string;
  links: { name: string; text: string; href: string; current?: boolean }[];
  photo?: { src: string; alt: string };
};

const heroBg =
  "radial-gradient(ellipse 55% 70% at 80% 10%, rgba(13,122,118,0.30) 0%, rgba(13,122,118,0) 70%)," +
  "linear-gradient(180deg, #041111 0%, #061a1a 100%)";

export default function ServiceHero({ crumbs, service, title, intro, links, photo }: Props) {
  return (
    <section className="relative overflow-hidden text-white" style={{ background: heroBg }}>
      <Navbar theme="transparent" />

      <div className="container-x pb-14 pt-8 lg:pb-20 lg:pt-10">
        <nav aria-label="Breadcrumb" className="rise rise-down">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/55">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight size={14} aria-hidden="true" className="text-white/25" />}
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white/90">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className={`mt-10 grid gap-12 lg:mt-14 lg:items-center lg:gap-16 ${photo ? "lg:grid-cols-12" : ""}`}>
          <HeroFade className={photo ? "lg:col-span-7" : "max-w-[60rem]"}>
            <h1 className="hero-heading text-balance text-[42px] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-[56px] lg:text-[64px] xl:text-[76px]">
              {title}
            </h1>
            <p className="rise rise-2 mt-7 max-w-[54ch] text-base leading-relaxed text-white/70 sm:text-lg">{intro}</p>
            <div className="rise rise-3 mt-10 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact#contact-form"
                className="btn-gradient inline-flex h-[52px] items-center gap-2 rounded-lg px-6 text-[15px] font-medium text-white"
              >
                Start Your Project <ButtonArrow />
              </Link>
              <Link
                href="/schedule-meeting"
                className="btn-outline inline-flex h-[52px] items-center gap-2 rounded-lg border border-white/70 px-6 text-[15px] font-medium text-white"
              >
                Book a Strategy Call <ButtonArrow />
              </Link>
            </div>
          </HeroFade>

          {photo && (
            <ParallaxMedia
              reveal
              shift={12}
              className="relative aspect-[16/11] overflow-hidden rounded-3xl bg-[#0a2626] lg:col-span-5 lg:aspect-[4/5] lg:max-h-[620px]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                preload
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              {/* Settles the photo into the dark teal of the page */}
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#041111]/55 via-transparent to-[#0d7a76]/10" />
            </ParallaxMedia>
          )}
        </div>

        {/* The service's sub-services */}
        {links.length > 0 && (
          <nav aria-label={`${service} services`} className="rise rise-4 mt-14 lg:mt-20">
            <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-px overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none">
              {links.map((l) => (
                <li key={l.href} className="w-[78%] shrink-0 snap-start sm:w-auto">
                  <Link
                    href={l.href}
                    aria-current={l.current ? "page" : undefined}
                    className={`group flex h-full flex-col justify-between gap-6 border-t py-5 pr-6 transition-colors duration-300 ${
                      l.current ? "border-accent" : "border-white/15 hover:border-white/60"
                    }`}
                  >
                    <span>
                      <span className={`block text-[17px] font-medium leading-snug ${l.current ? "text-accent" : "text-white"}`}>{l.name}</span>
                      <span className="mt-1.5 block text-sm leading-relaxed text-white/50">{l.text}</span>
                    </span>
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className={`transition-[translate,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                        l.current ? "text-accent" : "text-white/35 group-hover:text-white"
                      }`}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}
