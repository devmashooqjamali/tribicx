import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries, industryHref, type Industry } from "../../lib/industries";
import { projects } from "../../lib/projects";
import { servicePages } from "../../lib/servicePages";
import ButtonArrow from "../ButtonArrow";
import { ease, h2, pad } from "../service/styles";

/* Small pieces shared by the industry pages. The sections that give each page its own look are in its own file. */

export const h1 = "text-balance text-[42px] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-[56px] lg:text-[64px] xl:text-[76px]";
export const wrap = `container-x ${pad}`;
export const h3 = "text-[22px] font-semibold leading-tight tracking-[-0.015em] lg:text-2xl";

/** The two buttons of a hero. `light` is for a light background. */
export function Actions({ light = false, className = "" }: { light?: boolean; className?: string }) {
  const button = "inline-flex h-[52px] items-center gap-2 rounded-lg px-6 text-[15px] font-medium";
  return (
    <div className={`rise rise-3 flex flex-wrap gap-3.5 ${className}`}>
      <Link href="/contact#contact-form" className={`btn-gradient text-white ${button}`}>
        Start Your Project <ButtonArrow />
      </Link>
      <Link
        href="/schedule-meeting"
        className={`btn-outline border ${light ? "border-black/50 text-black hover:text-white" : "border-white/70 text-white"} ${button}`}
      >
        Book a Strategy Call <ButtonArrow />
      </Link>
    </div>
  );
}

type PhotoProps = { name: string; alt: string; sizes: string; className?: string; imageClass?: string; preload?: boolean };

/** A photo from public/assets/img (name without .webp) that fills its box; className gives the box its size */
export function Photo({ name, alt, sizes, className = "", imageClass = "", preload }: PhotoProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={`/assets/img/${name}.webp`} alt={alt} fill sizes={sizes} preload={preload} className={`object-cover ${imageClass}`} />
    </div>
  );
}

/** More room above the text of a section with a Backdrop, so the photo can be seen */
export const backdropPad = "pt-60! lg:pt-[340px]!";

/** Backdrops of the shared sections that should not be cut in the middle (Tailwind object-position) */
const positions: Record<string, string> = {
  "industries/healthcare/standards": "object-[50%_90%]",
  "industries/education/standards": "object-[50%_35%]",
  "industries/real-estate/standards": "object-[50%_25%]",
};

/** A photo behind the top of a dark section. It fades into the section's own colour, so the text stays easy to read. The section needs "relative isolate". */
export function Backdrop({ name, imageClass = positions[name], shade = "bg-gradient-to-b from-[#041111]/35 to-[#041111]/80 to-45%" }: { name: string; imageClass?: string; shade?: string }) {
  return (
    <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[520px] lg:h-[800px]" style={{ maskImage: "linear-gradient(to bottom, #000 30%, transparent)" }}>
      <Photo name={name} alt="" sizes="100vw" className="h-full" imageClass={imageClass} />
      <div className={`absolute inset-0 ${shade}`} />
    </div>
  );
}

/** The industry's projects that exist in projects.ts, with the reason they are shown */
export const workOf = (industry: Industry) =>
  (industry.work?.items ?? []).flatMap(({ slug, why, mockup }) => {
    const project = projects.find((p) => p.slug === slug);
    return project ? [{ project, why, image: mockup ? `/assets/img/portfolio/${mockup}` : project.image }] : [];
  });

/** Projects with pictures: one beside its text, two or four in pairs beside the heading, three in a row, or one large with two beside it. Nothing when the industry has none. */
export function Work({ industry, layout = "row", dark = false }: { industry: Industry; layout?: "row" | "feature"; dark?: boolean }) {
  const feature = layout === "feature";
  const work = workOf(industry);
  if (!industry.work || !work.length) return null;
  const single = work.length === 1;
  const pairs = !single && !feature && work.length % 2 === 0;
  const columns = single ? "" : feature ? "lg:grid-cols-[1.9fr_1fr]" : work.length === 3 ? "lg:grid-cols-3" : "sm:grid-cols-2";
  return (
    <section className={dark ? "bg-[#041111] text-white" : "bg-white text-black"}>
      <div className={`${wrap} ${pairs ? "grid lg:grid-cols-[1fr_2.2fr] lg:gap-16" : ""}`}>
        <h2 className={`max-w-[820px] ${h2}`}>{industry.work.heading}</h2>
        <ul className={`mt-12 grid gap-x-6 ${pairs ? "gap-y-10 lg:mt-0" : "gap-y-12 lg:mt-16"} ${columns}`}>
          {work.map(({ project, why, image }, i) => {
            const large = feature && i === 0;
            return (
              <li key={project.slug} className={large ? "lg:row-span-2" : ""}>
                <Link href={`/portfolio/${project.slug}`} className={`group flex h-full flex-col rounded-[22px] ${single ? "lg:flex-row lg:items-center lg:gap-16" : ""} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d7a76]`}>
                  <div className={`relative overflow-hidden rounded-[22px] bg-[#e9ecef] ${single ? "aspect-[4/3] lg:w-[60%] lg:shrink-0" : large ? "aspect-[4/3] lg:aspect-auto lg:flex-1" : "aspect-[4/3]"}`}>
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes={single || large ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
                      className={`object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none ${ease}`}
                    />
                  </div>
                  <div className={`mt-5 flex items-start justify-between gap-6 ${single ? "lg:mt-0 lg:flex-1" : ""}`}>
                    <div>
                      <h3 className={`${single ? "text-[28px] font-semibold leading-tight tracking-[-0.025em] lg:text-[44px]" : h3} transition-colors ${dark ? "group-hover:text-accent" : "group-hover:text-[#0d7a76]"}`}>{project.title}</h3>
                      <p className={`max-w-[46ch] leading-relaxed ${single ? "mt-3 text-lg lg:mt-5" : "mt-2 text-base"} ${dark ? "text-white/70" : "text-black/70"}`}>{why}</p>
                    </div>
                    <ArrowUpRight size={22} aria-hidden="true" className="mt-1 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Links to the services this industry needs most, and to the other industries */
export function MoreLinks({ industry }: { industry: Industry }) {
  const services = industry.services.flatMap((slug) => servicePages.find((p) => p.slug === slug) ?? []);
  const others = industries.filter((i) => i.slug !== industry.slug);
  const link = "inline-block py-1.5 underline-offset-[6px] transition-colors hover:text-[#0d7a76] hover:underline";
  return (
    <section className="bg-[#f4f8f8] text-black">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-2 lg:gap-20 lg:py-20">
        <nav aria-labelledby="related-services">
          <h2 id="related-services" className="text-lg font-medium text-[#0d7a76]">Services for {industry.title}</h2>
          <ul className="mt-5 text-2xl font-semibold leading-tight tracking-[-0.02em] lg:text-[28px]">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} className={link}>{s.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="other-industries">
          <h2 id="other-industries" className="text-lg font-medium text-[#0d7a76]">Other industries</h2>
          <ul className="mt-5 grid gap-x-8 text-lg sm:grid-cols-2">
            {others.map((i) => (
              <li key={i.slug}><Link href={industryHref(i.slug)} className={link}>{i.title}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
