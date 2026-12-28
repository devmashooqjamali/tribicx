import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ServiceView } from "../ServicePageView";
import { darkBg, h2, pad, section } from "./styles";

type Props = { view: ServiceView; variant: "bento" | "quad" | "dark" | "photo" };

/** A link to the sub-service, or a plain box when it has no page */
function Box({ href, className, style, children }: { href?: string; className: string; style?: React.CSSProperties; children: React.ReactNode }) {
  return href ? (
    <Link href={href} className={`group ${className}`} style={style}>
      {children}
    </Link>
  ) : (
    <div className={className} style={style}>{children}</div>
  );
}

const arrow = "shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

export default function Offer({ view, variant }: Props) {
  const { heading, intro, items, link } = view.offer;
  const dark = variant === "dark";
  // Three items stand side by side; with any other odd number the last one takes the whole row
  const three = items.length === 3;
  const fillsRow = (i: number) => !three && items.length % 2 === 1 && i === items.length - 1;

  // A tall photo with the heading on it, and the services in a white list beside it
  if (variant === "photo") {
    return (
      <section id="services" className={`${section} bg-[#f4f8f8] text-black`}>
        <div className={`container-x grid gap-5 lg:grid-cols-2 ${pad}`}>
          <div className="relative isolate flex min-h-[400px] flex-col justify-end overflow-hidden rounded-[28px] bg-[#041111] p-8 text-white lg:p-12">
            <Image src={view.photos?.hero ?? view.banner.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="-z-20 object-cover" />
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(4,17,17,0.94)_0%,rgba(4,17,17,0.76)_50%,rgba(4,17,17,0.25)_100%)]" />
            <h2 className={`max-w-[14ch] ${h2}`}>{heading}</h2>
            {intro && <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-white/85">{intro}</p>}
            {link && (
              <Link href={link.href} className="mt-6 inline-flex items-center gap-2 self-start font-medium text-accent underline-offset-[6px] hover:underline">
                {link.label} <ArrowRight size={18} aria-hidden="true" />
              </Link>
            )}
          </div>
          <ul className="grid overflow-hidden rounded-[28px] bg-white">
            {items.map((s) => (
              <li key={s.name} className="border-t border-black/10 first:border-t-0">
                <Box href={s.href} className="flex h-full items-center justify-between gap-6 p-7 transition-colors duration-300 hover:bg-[#e6f1f0] lg:px-10 lg:py-9">
                  <span>
                    <span className="block text-2xl font-semibold leading-tight tracking-[-0.015em]">{s.name}</span>
                    <span className="mt-2 block max-w-[44ch] text-base leading-relaxed text-black/70">{s.text}</span>
                  </span>
                  {s.href && <ArrowUpRight size={24} aria-hidden="true" className={`text-[#0d7a76] ${arrow}`} />}
                </Box>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section
      id="services"
      className={`${section} ${dark ? "text-white" : variant === "quad" ? "bg-[#f4f8f8] text-black" : "bg-white text-black"}`}
      style={dark ? { background: darkBg } : undefined}
    >
      <div className={`container-x ${pad}`}>
        <div className={variant === "quad" ? "mx-auto max-w-[820px] text-center" : "max-w-[900px]"}>
          <h2 className={h2}>{heading}</h2>
          {intro && <p className={`mt-6 max-w-[60ch] text-lg leading-relaxed ${variant === "quad" ? "mx-auto" : ""} ${dark ? "text-white/75" : "text-black/70"}`}>{intro}</p>}
          {link && (
            <Link
              href={link.href}
              className={`mt-6 inline-flex items-center gap-2 font-medium underline-offset-[6px] hover:underline ${dark ? "text-accent" : "text-[#0d7a76]"}`}
            >
              {link.label} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Bento: wide and narrow tiles alternate, the wide ones dark */}
        {variant === "bento" && (
          <ul className={`mt-12 grid gap-5 lg:mt-16 ${three ? "lg:grid-cols-3" : "lg:grid-cols-5"}`}>
            {items.map((s, i) => {
              // Of three equal tiles only the middle one is dark
              const wide = three ? i === 1 : fillsRow(i) || i % 4 === 0 || i % 4 === 3;
              return (
                <li key={s.name} className={three ? "" : fillsRow(i) ? "lg:col-span-5" : wide ? "lg:col-span-3" : "lg:col-span-2"}>
                  <Box
                    href={s.href}
                    className={`flex h-full min-h-[220px] flex-col justify-between gap-10 rounded-[24px] p-8 lg:min-h-[270px] lg:p-10 ${
                      wide ? "text-white" : "border border-black/10 bg-[#f4f8f8] text-black"
                    }`}
                    style={wide ? { background: darkBg } : undefined}
                  >
                    {s.href && <ArrowUpRight size={26} aria-hidden="true" className={`self-end ${arrow}`} />}
                    <span>
                      <span className="block text-[26px] font-semibold leading-tight tracking-[-0.015em] lg:text-[32px]">{s.name}</span>
                      <span className={`mt-3 block text-base leading-relaxed ${wide ? "text-white/85" : "text-black/70"}`}>{s.text}</span>
                    </span>
                  </Box>
                </li>
              );
            })}
          </ul>
        )}

        {/* Quad: one bordered sheet split into four */}
        {variant === "quad" && (
          <ul className={`mt-12 grid gap-px overflow-hidden rounded-[24px] border border-black/10 bg-black/10 lg:mt-16 ${three ? "lg:grid-cols-3" : "sm:grid-cols-2"}`}>
            {items.map((s, i) => (
              <li key={s.name} className={`bg-white ${fillsRow(i) ? "sm:col-span-2" : ""}`}>
                <Box href={s.href} className="flex h-full items-start justify-between gap-6 p-8 transition-colors duration-300 hover:bg-[#eaf4f3] lg:p-12">
                  <span>
                    <span className="block text-2xl font-semibold leading-tight tracking-[-0.015em] lg:text-[28px]">{s.name}</span>
                    <span className="mt-3 block max-w-[44ch] text-base leading-relaxed text-black/70">{s.text}</span>
                  </span>
                  {s.href && <ArrowUpRight size={24} aria-hidden="true" className={`text-[#0d7a76] ${arrow}`} />}
                </Box>
              </li>
            ))}
          </ul>
        )}

        {/* Dark: tall columns, three or four in a row */}
        {dark && (
          <ul className={`mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 ${items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {items.map((s) => (
              <li key={s.name}>
                <Box
                  href={s.href}
                  className="flex h-full flex-col justify-between gap-12 rounded-[22px] border border-white/15 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-accent/60 hover:bg-white/[0.08] lg:min-h-[320px]"
                >
                  <span>
                    <span className="block text-[23px] font-semibold leading-tight">{s.name}</span>
                    <span className="mt-4 block text-base leading-relaxed text-white/70">{s.text}</span>
                  </span>
                  {s.href && <ArrowUpRight size={24} aria-hidden="true" className={`text-accent ${arrow}`} />}
                </Box>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
