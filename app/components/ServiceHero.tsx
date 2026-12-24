import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import ButtonArrow from "./ButtonArrow";
import HeroFade from "./HeroFade";
import Navbar from "./Navbar";
import ServiceIcon from "./ServiceIcon";
import type { Point } from "../lib/servicePages";

/*
  Hero for service and sub-service pages, in the same world as the home hero:
  the dark teal field, the heading with its second half in teal, two buttons
  and the client row on the left; on the right a product-style panel built
  from the page's own content (what you get, how we deliver, the stack).
*/

type Props = {
  crumbs: { label: string; href?: string }[];
  /** Service name, for its icon and the panel title */
  service: string;
  /** Sub-service name under the panel title, when there is one */
  sub?: string;
  heading: string;
  intro: string;
  benefits: Point[];
  steps: Point[];
  tech: string[];
};

const heroBg =
  "radial-gradient(ellipse 58% 62% at 76% 48%, rgba(18, 92, 88, 0.42) 0%, rgba(7, 58, 56, 0.22) 48%, rgba(3, 22, 22, 0) 78%)," +
  "radial-gradient(ellipse 44% 48% at 12% 12%, rgba(24, 112, 107, 0.14) 0%, rgba(6, 42, 41, 0.08) 48%, rgba(3, 16, 17, 0) 76%)," +
  "linear-gradient(135deg, #040f10 0%, #061919 42%, #082824 72%, #041110 100%)";

const clients = [
  "/assets/img/testimonials/client-1.webp",
  "/assets/img/testimonials/client-2.webp",
  "/assets/img/testimonials/client-3.webp",
  "/assets/img/saas/client-1.webp",
  "/assets/img/saas/client-2.webp",
];

/** The heading's second half is set in teal, like the home hero */
function split(heading: string) {
  const words = heading.split(" ");
  const cut = Math.floor(words.length / 2);
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

export default function ServiceHero({ crumbs, service, sub, heading, intro, benefits, steps, tech }: Props) {
  const [lead, accent] = split(heading);

  return (
    <section className="relative overflow-hidden text-white" style={{ background: heroBg }}>
      <Navbar theme="transparent" />

      <HeroFade className="container-x relative pb-14 pt-6 sm:pb-16 sm:pt-8 lg:pb-[84px] lg:pt-[64px]">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:gap-16">
          {/* Left: where you are, the promise and the next step */}
          <div className="max-w-[560px]">
            <nav aria-label="Breadcrumb" className="rise rise-down">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#9cc9c6]">
                {crumbs.map((c, i) => (
                  <li key={c.label} className="flex items-center gap-1.5">
                    {i > 0 && <ChevronRight size={14} aria-hidden="true" className="text-white/30" />}
                    {c.href ? (
                      <Link href={c.href} className="transition-colors hover:text-white">
                        {c.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="font-medium text-accent">
                        {c.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>

            <h1 className="hero-heading mt-5 text-balance text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[42px] lg:text-[48px] xl:text-[54px]">
              {lead} <span className="text-[#62d7d1]">{accent}</span>
            </h1>

            <p className="rise rise-2 mt-5 max-w-[48ch] text-[15px] leading-relaxed text-[#cce2e3] sm:text-base">{intro}</p>

            <div className="rise rise-3 mt-8 flex flex-wrap items-center gap-3.5">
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

            <div className="rise rise-4 mt-9 flex items-center gap-4">
              <div className="flex shrink-0 -space-x-3.5" aria-hidden="true">
                {clients.map((src) => (
                  <div
                    key={src}
                    className="relative h-10 w-10 overflow-hidden rounded-full bg-[#0d3433] ring-2 ring-[#061a1a] shadow-[0_4px_10px_rgba(0,0,0,0.3)]"
                  >
                    <Image src={src} alt="" fill sizes="40px" className="object-cover" />
                  </div>
                ))}
              </div>
              <p className="text-[13px] leading-snug text-[#b6dcda] sm:text-sm">
                <span className="block font-semibold text-white">Trusted by 50+ growing brands</span>
                to design, build and launch their digital products
              </p>
            </div>
          </div>

          {/* Right: a product-style panel made from this page's content */}
          <div aria-hidden="true" className="rise rise-2 relative mx-auto w-full max-w-[560px] pb-10 pt-12 lg:pr-6">
            {/* Stack card, floating over the top right corner */}
            <div className="absolute right-0 top-0 z-10 w-[230px] rounded-2xl border border-white/12 bg-[#0b2626]/90 p-4 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)] backdrop-blur-md sm:w-[260px]">
              <p className="text-xs font-medium text-[#9cc9c6]">Built with</p>
              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {tech.slice(0, 6).map((t) => (
                  <li key={t} className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-1 text-[12px] text-white/85">
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Main panel */}
            <div className="relative rounded-[26px] border border-white/10 bg-[linear-gradient(160deg,rgba(14,52,51,0.9),rgba(5,22,22,0.95))] p-6 shadow-[0_40px_80px_-24px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-7">
              <div className="flex items-center gap-3.5 pr-[150px] sm:pr-[170px]">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#3aa9a6] to-[#0d7a76] text-white shadow-[0_10px_24px_-8px_rgba(13,122,118,0.95),inset_0_1px_0_rgba(255,255,255,0.25)]">
                  <ServiceIcon name={service} size={22} strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[15px] font-semibold">{sub ?? service}</p>
                  <p className="truncate text-xs text-[#9cc9c6]">{sub ? service : "Tribicx services"}</p>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5">
                {benefits.slice(0, 4).map((b) => (
                  <li key={b.title} className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#3aa9a6]/20 text-accent">
                      <Check size={14} strokeWidth={2.75} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{b.title}</p>
                      <p className="truncate text-xs text-white/55">{b.text}</p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Delivery track */}
              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="flex items-center justify-between text-xs text-[#9cc9c6]">
                  <span>Delivery</span>
                  <span className="text-accent">On track</span>
                </div>
                <ol className="mt-3 grid grid-cols-4 gap-2">
                  {steps.slice(0, 4).map((s, i) => (
                    <li key={s.title}>
                      <span
                        className={`block h-1.5 rounded-full ${
                          i < 2 ? "bg-gradient-to-r from-[#0d7a76] to-[#3dfafc]" : i === 2 ? "bg-[#3aa9a6]/40" : "bg-white/10"
                        }`}
                      />
                      <span className="mt-2 block truncate text-[11px] text-white/60">{s.title}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </HeroFade>
    </section>
  );
}
