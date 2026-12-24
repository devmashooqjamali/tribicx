import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ButtonArrow from "./ButtonArrow";
import HeroFade from "./HeroFade";
import Navbar from "./Navbar";
import ServiceIcon from "./ServiceIcon";

/*
  Hero for service and sub-service pages. Set like a section cover rather
  than the home hero: breadcrumb, the service name, a large title with the
  intro and buttons beside it, and along the bottom an index of the
  service's sub-services with the current page marked. The service's own
  icon sits large and faint behind the title.
*/

type Props = {
  crumbs: { label: string; href?: string }[];
  service: string;
  heading: string;
  intro: string;
  index: { name: string; href: string; current?: boolean }[];
};

const coverBg =
  "radial-gradient(ellipse 60% 80% at 85% 10%, rgba(13,122,118,0.28) 0%, rgba(13,122,118,0) 70%)," +
  "linear-gradient(180deg, #051616 0%, #061b1b 100%)";

export default function ServiceHero({ crumbs, service, heading, intro, index }: Props) {
  return (
    <section className="relative overflow-hidden text-white" style={{ background: coverBg }}>
      {/* The service's icon, large and faint, as the cover's mark */}
      <ServiceIcon
        name={service}
        strokeWidth={0.6}
        className="pointer-events-none absolute -right-16 top-10 h-[420px] w-[420px] text-white/[0.045] lg:right-[4%] lg:top-16 lg:h-[520px] lg:w-[520px]"
      />

      <div className="relative">
        <Navbar theme="transparent" />

        <HeroFade className="container-x pb-10 pt-8 lg:pb-12 lg:pt-14">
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

          <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="rise rise-1 flex items-center gap-2.5 text-base font-medium text-accent">
                <ServiceIcon name={service} size={20} strokeWidth={1.75} />
                {service}
              </p>
              <h1 className="hero-heading mt-5 text-balance text-[38px] font-medium leading-[1.04] tracking-[-0.035em] sm:text-[50px] lg:text-[62px] xl:text-[70px]">
                {heading}
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pb-2">
              <p className="rise rise-2 max-w-[44ch] text-base leading-relaxed text-white/75 sm:text-[17px]">{intro}</p>
              <div className="rise rise-3 mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact#contact-form"
                  className="btn-gradient inline-flex h-[46px] items-center gap-2 rounded-lg px-6 text-sm font-medium text-white sm:text-[15px]"
                >
                  Start Your Project <ButtonArrow />
                </Link>
                <Link
                  href="/schedule-meeting"
                  className="btn-outline inline-flex h-[46px] items-center gap-2 rounded-lg border border-white/70 px-6 text-sm font-medium text-white sm:text-[15px]"
                >
                  Book a Strategy Call <ButtonArrow />
                </Link>
              </div>
            </div>
          </div>

          {/* Index of this service's sub-services */}
          {index.length > 0 && (
            <nav aria-label={`${service} services`} className="rise rise-4 mt-14 lg:mt-20">
              <ul className="-mx-5 flex snap-x overflow-x-auto border-t border-white/12 px-5 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
                {index.map((item) => (
                  <li key={item.href} className="min-w-[70%] shrink-0 snap-start sm:min-w-0">
                    <Link
                      href={item.href}
                      aria-current={item.current ? "page" : undefined}
                      className={`group -mt-px flex h-full items-start justify-between gap-3 border-t-2 py-5 pr-6 text-[15px] leading-snug transition-colors ${
                        item.current
                          ? "border-accent text-white"
                          : "border-transparent text-white/55 hover:border-white/40 hover:text-white"
                      }`}
                    >
                      {item.name}
                      <ChevronRight
                        size={16}
                        aria-hidden="true"
                        className={`mt-0.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 ${item.current ? "text-accent" : "text-white/30"}`}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </HeroFade>
      </div>
    </section>
  );
}
