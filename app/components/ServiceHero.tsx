import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import ButtonArrow from "./ButtonArrow";
import HeroFade from "./HeroFade";
import Navbar from "./Navbar";
import ServiceIcon from "./ServiceIcon";

/*
  Hero for service and sub-service pages, led by type: breadcrumb, the
  service name, a large title, the intro and two buttons. On the right, the
  service's sub-services as a short list of links, the current one marked,
  and the technology behind it along the bottom.
*/

type Props = {
  crumbs: { label: string; href?: string }[];
  service: string;
  title: string;
  intro: string;
  links: { name: string; text: string; href: string; current?: boolean }[];
  stack: string[];
};

const heroBg =
  "radial-gradient(ellipse 60% 80% at 85% 0%, rgba(13,122,118,0.34) 0%, rgba(13,122,118,0) 70%)," +
  "radial-gradient(ellipse 40% 50% at 0% 100%, rgba(13,122,118,0.14) 0%, rgba(13,122,118,0) 70%)," +
  "linear-gradient(180deg, #041111 0%, #061a1a 100%)";

export default function ServiceHero({ crumbs, service, title, intro, links, stack }: Props) {
  return (
    <section className="relative overflow-hidden text-white" style={{ background: heroBg }}>
      {/* The service's icon, large and faint, behind the list */}
      <ServiceIcon
        name={service}
        strokeWidth={0.5}
        className="pointer-events-none absolute -right-24 -top-10 hidden h-[560px] w-[560px] text-white/[0.035] lg:block"
      />

      <div className="relative">
        <Navbar theme="transparent" />

        <HeroFade className="container-x pb-12 pt-8 lg:pb-16 lg:pt-12">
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

          <div className="mt-12 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-7">
              <p className="rise rise-1 inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent/[0.07] py-1.5 pl-3 pr-4 text-sm font-medium text-accent">
                <ServiceIcon name={service} size={17} strokeWidth={1.75} />
                {service}
              </p>
              <h1 className="hero-heading mt-7 text-balance text-[42px] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-[56px] lg:text-[68px] xl:text-[78px]">
                {title}
              </h1>
              <p className="rise rise-2 mt-7 max-w-[52ch] text-base leading-relaxed text-white/70 sm:text-lg">{intro}</p>
              <div className="rise rise-3 mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact#contact-form"
                  className="btn-gradient inline-flex h-[50px] items-center gap-2 rounded-lg px-6 text-[15px] font-medium text-white"
                >
                  Start Your Project <ButtonArrow />
                </Link>
                <Link
                  href="/schedule-meeting"
                  className="btn-outline inline-flex h-[50px] items-center gap-2 rounded-lg border border-white/70 px-6 text-[15px] font-medium text-white"
                >
                  Book a Strategy Call <ButtonArrow />
                </Link>
              </div>
            </div>

            {/* The service's sub-services */}
            {links.length > 0 && (
              <nav aria-label={`${service} services`} className="rise rise-3 lg:col-span-5">
                <p className="text-sm text-white/50">{service} services</p>
                <ul className="mt-4 border-t border-white/12">
                  {links.map((l) => (
                    <li key={l.href} className="border-b border-white/12">
                      <Link
                        href={l.href}
                        aria-current={l.current ? "page" : undefined}
                        className="group flex items-center justify-between gap-6 py-5"
                      >
                        <span>
                          <span
                            className={`block text-lg font-medium transition-colors sm:text-xl ${
                              l.current ? "text-accent" : "text-white group-hover:text-accent"
                            }`}
                          >
                            {l.name}
                          </span>
                          <span className="mt-1 block text-sm text-white/50">{l.text}</span>
                        </span>
                        <ArrowUpRight
                          size={20}
                          aria-hidden="true"
                          className={`shrink-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                            l.current ? "text-accent" : "text-white/35 group-hover:text-accent"
                          }`}
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>

          {stack.length > 0 && (
            <div className="rise rise-4 mt-16 flex flex-col gap-4 border-t border-white/12 pt-7 sm:flex-row sm:items-center sm:gap-8 lg:mt-20">
              <p className="shrink-0 text-sm text-white/50">Built with</p>
              <ul className="flex flex-wrap gap-2">
                {stack.map((tech) => (
                  <li key={tech} className="rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-white/80">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </HeroFade>
      </div>
    </section>
  );
}
