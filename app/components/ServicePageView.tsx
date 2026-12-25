import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircleCheck, Plus, type LucideIcon } from "lucide-react";
import CallToAction from "./CallToAction";
import Footer from "./Footer";
import SectionNav from "./SectionNav";
import ProcessSteps from "./ProcessSteps";
import ServiceHero from "./ServiceHero";
import ScrollReveal from "./ScrollReveal";
import { projects } from "../lib/projects";
import type { Point } from "../lib/servicePages";
import { standardsByName } from "../lib/standards";

/*
  One template for service and sub-service pages, in this order:
  hero, a bar of section links that stays on screen, overview, challenges (over the banner photo),
  the services we offer, features, how we work, technology,
  standards, related work, FAQs, then the call to action.
  Sections with no content are left out, and so are their links.
*/

export type ServiceView = {
  crumbs: { label: string; href?: string }[];
  /** Service name, for its icon */
  service: string;
  title: string;
  intro: string;
  /** The service's sub-services, listed in the hero */
  links: { name: string; text: string; href: string; current?: boolean }[];
  stack: string[];
  overview: { heading: string; text: string; stats?: { value: string; label: string }[]; audience?: Point[] };
  challenges: { heading: string; intro?: string; items: Point[] };
  offer: {
    heading: string;
    intro?: string;
    items: { name: string; text: string; href?: string }[];
    link?: { label: string; href: string };
  };
  /** Its photo is the background of the challenges section */
  banner: { heading: string; button: string; image: string };
  features: { heading: string; intro?: string; items: { icon?: LucideIcon; title: string; text: string }[] };
  process: { heading: string; text?: string; items: Point[] };
  /** Technology with what it is used for; without it the stack is shown as tiles */
  tech?: { name: string; use: string }[];
  standards: string[];
  related: { slug: string; text: string }[];
  faqs?: { q: string; a: string }[];
};

const h2 = "text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[42px] lg:text-[52px]";
const section = "scroll-mt-16";

const darkBg =
  "radial-gradient(ellipse 50% 70% at 100% 0%, rgba(13,122,118,0.32) 0%, rgba(13,122,118,0) 100%)," +
  "linear-gradient(160deg, #041111 0%, #061a1a 55%, #072321 100%)";

export default function ServicePageView({ view }: { view: ServiceView }) {
  const related = view.related
    .map((r) => ({ ...r, project: projects.find((p) => p.slug === r.slug) }))
    .filter((r): r is typeof r & { project: NonNullable<typeof r.project> } => Boolean(r.project));
  const standards = view.standards.map((name) => standardsByName[name]).filter(Boolean);
  const features = view.features.items;
  // The dark call-to-action cell fills whatever is left of the last row of three
  const ctaSpan = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][features.length % 3];

  const links = [
    { id: "overview", label: "Overview" },
    { id: "challenges", label: "Challenges" },
    view.offer.items.length > 0 && { id: "services", label: "Services" },
    features.length > 0 && { id: "features", label: "Features" },
    { id: "process", label: "Process" },
    standards.length > 0 && { id: "standards", label: "Standards" },
    related.length > 0 && { id: "work", label: "Work" },
    view.faqs?.length && { id: "faqs", label: "FAQs" },
  ].filter((l): l is { id: string; label: string } => Boolean(l));

  return (
    <>
      <main>
        <ServiceHero
          crumbs={view.crumbs}
          service={view.service}
          title={view.title}
          intro={view.intro}
          links={view.links}
        />

        <div>
          <SectionNav links={links} />

          <ScrollReveal auto>
            {/* Overview: who we are for this service, with figures or the audience */}
            <section id="overview" className={`${section} bg-white text-black`}>
              <div className="container-x py-16 lg:py-28">
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                  <h2 className={`${h2} lg:col-span-6`}>{view.overview.heading}</h2>
                  <p className="text-lg leading-relaxed text-black/70 lg:col-span-6 lg:pt-3">{view.overview.text}</p>
                </div>

                {view.overview.stats && (
                  <dl className="mt-14 grid grid-cols-2 gap-y-10 border-t border-black/10 pt-10 lg:mt-20 lg:grid-cols-4">
                    {view.overview.stats.map((s) => (
                      <div key={s.label} className="pr-6">
                        <dt className="sr-only">{s.label}</dt>
                        <dd>
                          <span className="block text-[44px] font-semibold leading-none tracking-[-0.03em] text-[#0b5f5c] sm:text-[56px] lg:text-[64px]">
                            {s.value}
                          </span>
                          <span className="mt-3 block text-lg text-black/70 sm:text-xl">{s.label}</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {view.overview.audience && view.overview.audience.length > 0 && (
                  <div className="mt-14 border-t border-black/10 pt-10 lg:mt-20">
                    <h3 className="text-base font-medium text-[#0d7a76]">Who it&apos;s for</h3>
                    <ul className="mt-6 grid gap-8 sm:grid-cols-3">
                      {view.overview.audience.map((a) => (
                        <li key={a.title}>
                          <p className="text-2xl font-semibold tracking-[-0.01em]">{a.title}</p>
                          <p className="mt-2 text-base leading-relaxed text-black/65">{a.text}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>

            {/* Challenges: three problems, each with what we do about it, over the service's photo */}
            <section id="challenges" className={`${section} relative isolate overflow-hidden bg-[#020a0a] text-white`}>
              <Image src={view.banner.image} alt="" fill sizes="100vw" className="-z-20 object-cover" />
              {/* Dark from the top, so the heading and the three columns stay easy to read */}
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#020a0a]/85 via-[#020a0a]/65 to-[#020a0a]/80" />
              <div className="container-x py-16 lg:py-28">
                <h2 className={`${h2} max-w-[24ch]`}>{view.challenges.heading}</h2>
                {view.challenges.intro && (
                  <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-white/75">{view.challenges.intro}</p>
                )}
                <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10 lg:mt-20 lg:gap-14">
                  {view.challenges.items.map((c) => (
                    <li key={c.title} className="border-t-2 border-accent pt-7">
                      <h3 className="text-balance text-[26px] font-semibold leading-[1.15] tracking-[-0.015em] lg:text-[30px]">{c.title}</h3>
                      <p className="mt-5 text-base leading-relaxed text-white/75 lg:text-[17px]">{c.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* The services we offer: links to each sub-service page */}
            {view.offer.items.length > 0 && (
              <section id="services" className={`${section} bg-white text-black`}>
                <div className="container-x py-16 lg:py-28">
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
                    <div>
                      <h2 className={`${h2} max-w-[20ch]`}>{view.offer.heading}</h2>
                      {view.offer.intro && <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-black/70">{view.offer.intro}</p>}
                    </div>
                    {view.offer.link && (
                      <Link
                        href={view.offer.link.href}
                        className="group inline-flex shrink-0 items-center gap-2 text-base font-medium text-[#0d7a76] underline-offset-[6px] hover:underline"
                      >
                        {view.offer.link.label}
                        <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    )}
                  </div>
                  <ul className={`mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 ${view.offer.items.length === 3 ? "lg:grid-cols-3" : ""}`}>
                    {view.offer.items.map((s) => {
                      const body = (
                        <>
                          <span className="flex items-start justify-between gap-6">
                            <span className="text-2xl font-semibold tracking-[-0.01em] transition-colors group-hover:text-[#0d7a76]">{s.name}</span>
                            {s.href && (
                              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-black/10 transition-colors duration-300 group-hover:border-[#0d7a76] group-hover:bg-[#0d7a76] group-hover:text-white">
                                <ArrowUpRight size={18} aria-hidden="true" />
                              </span>
                            )}
                          </span>
                          <span className="mt-4 block max-w-[46ch] text-base leading-relaxed text-black/65">{s.text}</span>
                        </>
                      );
                      return (
                        <li key={s.name}>
                          {s.href ? (
                            <Link
                              href={s.href}
                              className="group block h-full rounded-2xl border border-black/10 p-7 transition-colors duration-300 hover:border-[#0d7a76]/40 hover:bg-[#f2f7f7] lg:p-9"
                            >
                              {body}
                            </Link>
                          ) : (
                            <div className="h-full rounded-2xl border border-black/10 p-7 lg:p-9">{body}</div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </section>
            )}

            {/* Features: a ruled grid, the last cell asks for a call */}
            {features.length > 0 && (
              <section id="features" className={`${section} bg-white text-black`}>
                <div className="container-x py-16 lg:py-28">
                  <h2 className={`${h2} max-w-[20ch]`}>{view.features.heading}</h2>
                  {view.features.intro && <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-black/70">{view.features.intro}</p>}
                  <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
                    {features.map((f) => {
                      const Icon = f.icon ?? CircleCheck;
                      return (
                        // On hover the card fills with the theme's dark teal gradient and its text turns light
                        <li
                          key={f.title}
                          className="group relative isolate overflow-hidden rounded-2xl border border-black/10 p-7 transition-[border-color,translate,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-transparent hover:shadow-[0_24px_50px_-24px_rgba(6,26,26,0.6)] lg:p-8"
                        >
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                            style={{ background: darkBg }}
                          />
                          <Icon
                            size={34}
                            strokeWidth={1.4}
                            aria-hidden="true"
                            className="text-[#0d7a76] transition-[color,scale] duration-500 group-hover:scale-110 group-hover:text-accent"
                          />
                          <h3 className="mt-8 text-[22px] font-semibold leading-tight tracking-[-0.01em] transition-colors duration-500 group-hover:text-white lg:text-2xl">{f.title}</h3>
                          <p className="mt-3 text-[15px] leading-relaxed text-black/65 transition-colors duration-500 group-hover:text-white/70">{f.text}</p>
                        </li>
                      );
                    })}
                    <li className={`flex flex-col justify-between gap-8 rounded-2xl p-7 text-white sm:col-span-2 lg:p-8 ${ctaSpan}`} style={{ background: darkBg }}>
                      <p className="text-balance text-[26px] font-semibold leading-[1.15] tracking-[-0.015em] lg:text-[30px]">
                        Need something that is not on this list?
                      </p>
                      <Link
                        href="/schedule-meeting"
                        className="group inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-colors hover:bg-accent"
                      >
                        Book a Strategy Call
                        <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  </ul>
                </div>
              </section>
            )}

            {/* How we work: numbered stages */}
            <section id="process" className={`${section} text-white`} style={{ background: darkBg }}>
              <div className="container-x py-16 lg:py-28">
                <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
                  <h2 className={`${h2} lg:col-span-7`}>{view.process.heading}</h2>
                  {view.process.text && <p className="text-lg leading-relaxed text-white/70 lg:col-span-5">{view.process.text}</p>}
                </div>
                <ProcessSteps items={view.process.items} />
              </div>
            </section>

            {/* Technology: what each tool is for, or the stack as tiles */}
            {(view.tech?.length || view.stack.length > 0) && (
              <section className={`${section} bg-[#f2f7f7] text-black`}>
                <div className="container-x grid gap-10 py-16 lg:grid-cols-12 lg:gap-12 lg:py-28">
                  <h2 className={`${h2} lg:col-span-4`}>Technology we use</h2>
                  {view.tech?.length ? (
                    <dl className="border-t border-black/15 lg:col-span-8">
                      {view.tech.map((t) => (
                        <div key={t.name} className="grid gap-1 border-b border-black/10 py-5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-8">
                          <dt className="text-lg font-semibold text-[#0b5f5c]">{t.name}</dt>
                          <dd className="text-base leading-relaxed text-black/65">{t.use}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-4">
                      {view.stack.map((tech) => (
                        <li key={tech} className="grid min-h-[88px] place-items-center rounded-xl bg-white px-4 text-center text-base font-medium">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            )}

            {/* Standards: the rules this kind of product is built to */}
            {standards.length > 0 && (
              <section id="standards" className={`${section} bg-white text-black`}>
                <div className="container-x py-16 lg:py-28">
                  <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
                    <h2 className={`${h2} lg:col-span-6`}>Security & compliance we build to</h2>
                    <p className="text-lg leading-relaxed text-black/70 lg:col-span-6 lg:pt-3">
                      Security and compliance are planned in from the first sprint: architecture, data handling, testing and
                      release. These are the standards that usually apply to this kind of work. Where a formal audit or
                      certification is needed, we prepare your product and documentation for it.
                    </p>
                  </div>
                  <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-16 lg:grid-cols-4">
                    {standards.map((s) => (
                      // On hover the card lifts onto white with a teal edge, and its icon fills with teal
                      <li
                        key={s.name}
                        className="group relative isolate flex flex-col items-center overflow-hidden rounded-2xl border border-transparent bg-[#f2f7f7] px-5 py-9 text-center transition-[translate,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#0d7a76]/25 hover:bg-white hover:shadow-[0_24px_50px_-24px_rgba(13,122,118,0.45)]"
                      >
                        {/* A soft teal light rises from the bottom of the card */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 translate-y-full bg-[radial-gradient(ellipse_at_50%_100%,rgba(13,122,118,0.14),transparent_70%)] opacity-0 transition-[translate,opacity] duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                        />
                        <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-[#0d7a76] shadow-[0_6px_20px_-8px_rgba(13,122,118,0.35)] transition-[background-color,color,scale,rotate,box-shadow] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-[#0d7a76] group-hover:text-white group-hover:shadow-[0_10px_28px_-8px_rgba(13,122,118,0.6)]">
                          <s.icon size={28} strokeWidth={1.5} aria-hidden="true" />
                        </span>
                        <h3 className="mt-5 text-lg font-semibold transition-colors duration-300 group-hover:text-[#0b5f5c]">{s.name}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-black/60">{s.how}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* Related work */}
            {related.length > 0 && (
              <section id="work" className={`${section} bg-[#f2f7f7] text-black`}>
                <div className="container-x py-16 lg:py-28">
                  <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
                    <h2 className={h2}>Related work</h2>
                    <Link
                      href="/portfolio"
                      className="group/all inline-flex shrink-0 items-center gap-2 text-base font-medium text-[#0d7a76] underline-offset-[6px] hover:underline"
                    >
                      View all projects
                      <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover/all:-translate-y-0.5 group-hover/all:translate-x-0.5" />
                    </Link>
                  </div>
                  <ul className={`mt-12 grid gap-6 sm:grid-cols-2 ${related.length >= 3 ? "lg:grid-cols-3" : ""}`}>
                    {related.map(({ project, text }) => (
                      <li key={project.slug}>
                        <Link
                          href={`/portfolio/${project.slug}`}
                          className="group block rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d7a76]"
                        >
                          <div className="relative h-[260px] overflow-hidden rounded-[22px] sm:h-[300px]" style={{ backgroundColor: project.stage ?? "#0b2326" }}>
                            {project.fit === "contain" ? (
                              <div className="absolute inset-[8%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
                                <Image src={project.image} alt={`${project.title} project`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-contain" />
                              </div>
                            ) : (
                              <Image
                                src={project.image}
                                alt={`${project.title} project`}
                                fill
                                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                                className={`transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] ${
                                  project.fit === "browser" ? "object-cover object-top" : "object-cover"
                                }`}
                              />
                            )}
                          </div>
                          <div className="mt-5 flex items-start justify-between gap-4">
                            <div>
                              <p className="text-sm text-[#0d7a76]">{project.kind}</p>
                              <h3 className="mt-1 text-xl font-semibold transition-colors group-hover:text-[#0d7a76]">{project.title}</h3>
                              <p className="mt-2 text-[15px] leading-relaxed text-black/65">{text}</p>
                            </div>
                            <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/10 bg-white transition-colors group-hover:border-[#0d7a76] group-hover:bg-[#0d7a76] group-hover:text-white">
                              <ArrowUpRight size={18} aria-hidden="true" />
                            </span>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* Questions */}
            {view.faqs && view.faqs.length > 0 && (
              <section id="faqs" className={`${section} bg-white text-black`}>
                <div className="container-x grid gap-10 py-16 lg:grid-cols-12 lg:gap-12 lg:py-28">
                  <h2 className={`lg:col-span-4 ${h2}`}>Frequently asked questions</h2>
                  <div className="divide-y divide-black/10 border-y border-black/10 lg:col-span-8">
                    {view.faqs.map((f) => (
                      <details key={f.q} className="group py-6">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold sm:text-xl [&::-webkit-details-marker]:hidden">
                          {f.q}
                          <Plus size={22} aria-hidden="true" className="shrink-0 text-[#0d7a76] transition-transform duration-300 group-open:rotate-45" />
                        </summary>
                        <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-black/70">{f.a}</p>
                      </details>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* CallToAction has no top padding of its own */}
            <div className="bg-white pt-4">
              <CallToAction />
            </div>
          </ScrollReveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
