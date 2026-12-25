import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus, type LucideIcon } from "lucide-react";
import CallToAction from "./CallToAction";
import Footer from "./Footer";
import ParallaxMedia from "./ParallaxMedia";
import SectionNav from "./SectionNav";
import ProcessSteps from "./ProcessSteps";
import ServiceHero from "./ServiceHero";
import ScrollReveal from "./ScrollReveal";
import { featureIcon } from "../lib/featureIcons";
import { projects } from "../lib/projects";
import type { Point } from "../lib/servicePages";
import type { ServicePhotos } from "../lib/servicePhotos";
import { standardsByName } from "../lib/standards";

/*
  One template for service and sub-service pages, in this order:
  hero (with the service's photo), a bar of section links that stays on screen, overview,
  challenges (over the second photo), the services we offer, features, how we work,
  technology, standards, related work, FAQs, then the call to action.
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
  /** Its photo is the background of the challenges section when the service has no photos of its own */
  banner: { heading: string; button: string; image: string };
  /** The service's own photos: one beside the hero title, one behind the challenges */
  photos?: ServicePhotos;
  features: { heading: string; intro?: string; items: { icon?: LucideIcon; title: string; text: string }[] };
  process: { heading: string; text?: string; items: Point[] };
  /** Technology with what it is used for; without it the stack is shown as tiles */
  tech?: { name: string; use: string }[];
  standards: string[];
  related: { slug: string; text: string }[];
  faqs?: { q: string; a: string }[];
};

const h2 = "text-balance text-[34px] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[44px] lg:text-[54px]";
const section = "scroll-mt-16";
const pad = "py-20 lg:py-32";
const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const darkBg =
  "radial-gradient(ellipse 50% 70% at 100% 0%, rgba(13,122,118,0.32) 0%, rgba(13,122,118,0) 100%)," +
  "linear-gradient(160deg, #041111 0%, #061a1a 55%, #072321 100%)";

export default function ServicePageView({ view }: { view: ServiceView }) {
  const related = view.related
    .map((r) => ({ ...r, project: projects.find((p) => p.slug === r.slug) }))
    .filter((r): r is typeof r & { project: NonNullable<typeof r.project> } => Boolean(r.project));
  const standards = view.standards.map((name) => standardsByName[name]).filter(Boolean);
  const features = view.features.items;
  // Three or four across, whichever leaves no gap in the last row
  const standardCols = standards.length % 4 !== 0 && standards.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4";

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
          photo={view.photos && { src: view.photos.hero, alt: view.photos.alt }}
        />

        <div>
          <SectionNav links={links} />

          <ScrollReveal auto>
            {/* Overview: who we are for this service, with figures or the audience */}
            <section id="overview" className={`${section} bg-white text-black`}>
              <div className={`container-x ${pad}`}>
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                  <h2 className={`${h2} lg:col-span-6`}>{view.overview.heading}</h2>
                  <p className="max-w-[62ch] text-lg leading-relaxed text-black/70 lg:col-span-5 lg:col-start-8 lg:pt-3">
                    {view.overview.text}
                  </p>
                </div>

                {view.overview.stats && (
                  <dl className="mt-16 grid grid-cols-2 gap-y-10 border-t border-black/10 pt-10 lg:mt-24 lg:grid-cols-4">
                    {view.overview.stats.map((s) => (
                      <div key={s.label} className="pr-6">
                        <dt className="sr-only">{s.label}</dt>
                        <dd>
                          <span className="block text-[44px] font-semibold leading-none tracking-[-0.03em] text-[#0b5f5c] tabular-nums sm:text-[56px] lg:text-[64px]">
                            {s.value}
                          </span>
                          <span className="mt-3 block text-lg text-black/65">{s.label}</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {view.overview.audience && view.overview.audience.length > 0 && (
                  <div className="mt-16 lg:mt-24">
                    <h3 className="text-base font-medium text-[#0d7a76]">Who it&apos;s for</h3>
                    <ul className="mt-6 grid gap-x-10 sm:grid-cols-3">
                      {view.overview.audience.map((a) => (
                        <li key={a.title} className="border-t border-black/10 py-7">
                          <p className="text-[22px] font-semibold tracking-[-0.01em]">{a.title}</p>
                          <p className="mt-2 text-base leading-relaxed text-black/65">{a.text}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>

            {/* Challenges: problems and what we do about them, over the service's second photo */}
            <section id="challenges" className={`${section} relative isolate overflow-hidden bg-[#020a0a] text-white`}>
              <ParallaxMedia shift={16} className="absolute inset-0 -z-20">
                <Image src={view.photos?.detail ?? view.banner.image} alt="" fill sizes="100vw" className="object-cover" />
              </ParallaxMedia>
              {/* Darker on the left where the heading sits, so text stays easy to read */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,10,10,0.94)_0%,rgba(2,10,10,0.82)_45%,rgba(2,10,10,0.7)_100%)]"
              />
              <div className={`container-x grid gap-12 lg:grid-cols-12 lg:gap-16 ${pad}`}>
                <div className="lg:col-span-5">
                  <div className="lg:sticky lg:top-32">
                    <h2 className={`${h2} max-w-[16ch]`}>{view.challenges.heading}</h2>
                    {view.challenges.intro && (
                      <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-white/75">{view.challenges.intro}</p>
                    )}
                  </div>
                </div>
                <ul className="lg:col-span-7">
                  {view.challenges.items.map((c) => (
                    <li key={c.title} className="border-t border-white/20 py-9 first:pt-9 lg:py-11">
                      <h3 className="text-balance text-[24px] font-semibold leading-[1.15] tracking-[-0.015em] lg:text-[30px]">{c.title}</h3>
                      <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-white/75 lg:text-[17px]">{c.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* The services we offer: a ruled list of links to each sub-service page */}
            {view.offer.items.length > 0 && (
              <section id="services" className={`${section} bg-white text-black`}>
                <div className={`container-x ${pad}`}>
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
                  <ul className="mt-12 border-b border-black/10 lg:mt-16">
                    {view.offer.items.map((s) => {
                      const body = (
                        <>
                          <span
                            className={`text-[24px] font-semibold leading-tight tracking-[-0.015em] transition-[translate,color] duration-500 ${ease} group-hover:translate-x-2 group-hover:text-[#0b5f5c] md:col-span-5 lg:text-[30px]`}
                          >
                            {s.name}
                          </span>
                          <span className="max-w-[52ch] text-base leading-relaxed text-black/65 md:col-span-6">{s.text}</span>
                          {s.href && (
                            <span
                              className={`hidden h-12 w-12 place-items-center justify-self-end rounded-full border border-black/15 transition-[background-color,border-color,color,rotate] duration-500 ${ease} group-hover:-rotate-45 group-hover:border-[#0d7a76] group-hover:bg-[#0d7a76] group-hover:text-white md:col-span-1 md:grid`}
                            >
                              <ArrowRight size={20} aria-hidden="true" />
                            </span>
                          )}
                        </>
                      );
                      const row = "grid gap-3 border-t border-black/10 py-8 md:grid-cols-12 md:items-center md:gap-8 lg:py-10";
                      return (
                        <li key={s.name}>
                          {s.href ? (
                            <Link href={s.href} className={`group ${row}`}>
                              {body}
                            </Link>
                          ) : (
                            <div className={row}>{body}</div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </section>
            )}

            {/* Features: the heading and a call stay in view while the list scrolls past */}
            {features.length > 0 && (
              <section id="features" className={`${section} bg-[#f4f8f8] text-black`}>
                <div className={`container-x grid gap-12 lg:grid-cols-12 lg:gap-16 ${pad}`}>
                  <div className="lg:col-span-4">
                    <div className="lg:sticky lg:top-32">
                      <h2 className={`${h2} max-w-[14ch]`}>{view.features.heading}</h2>
                      {view.features.intro && <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-black/70">{view.features.intro}</p>}
                      <p className="mt-8 max-w-[34ch] text-base leading-relaxed text-black/65">
                        Need something that is not on this list? Tell us what you are building.
                      </p>
                      <Link
                        href="/schedule-meeting"
                        className="group mt-5 inline-flex items-center gap-2 rounded-full bg-[#061a1a] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0d7a76]"
                      >
                        Book a Strategy Call
                        <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                  <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
                    {features.map((f) => {
                      const Icon = f.icon ?? featureIcon(f.title);
                      return (
                        // On hover the card fills with the theme's dark teal gradient and its text turns light
                        <li
                          key={f.title}
                          className={`group relative isolate overflow-hidden rounded-2xl border border-black/[0.07] bg-white p-7 transition-[border-color,translate,box-shadow] duration-500 ${ease} hover:-translate-y-1 hover:border-transparent hover:shadow-[0_24px_50px_-24px_rgba(6,26,26,0.6)] lg:p-9`}
                        >
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                            style={{ background: darkBg }}
                          />
                          <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#e6f1f0] text-[#0d7a76] transition-[background-color,color] duration-500 group-hover:bg-white/10 group-hover:text-accent">
                            <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                          </span>
                          <h3 className="mt-10 text-[21px] font-semibold leading-tight tracking-[-0.01em] transition-colors duration-500 group-hover:text-white lg:text-[23px]">
                            {f.title}
                          </h3>
                          <p className="mt-3 text-[15px] leading-relaxed text-black/65 transition-colors duration-500 group-hover:text-white/75">{f.text}</p>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </section>
            )}

            {/* How we work: the steps on a line that fills as you scroll */}
            <section id="process" className={`${section} text-white`} style={{ background: darkBg }}>
              <div className={`container-x grid gap-14 lg:grid-cols-12 lg:gap-16 ${pad}`}>
                <div className="lg:col-span-5">
                  <div className="lg:sticky lg:top-32">
                    <h2 className={`${h2} max-w-[14ch]`}>{view.process.heading}</h2>
                    <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-white/70">
                      {view.process.text ??
                        "One team from the first workshop to launch day, with a working build to review at the end of every stage."}
                    </p>
                    <Link
                      href="/schedule-meeting"
                      className="btn-gradient mt-9 inline-flex h-[50px] items-center gap-2 rounded-lg px-6 text-[15px] font-medium text-white"
                    >
                      Plan your project with us
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-7 lg:pt-2">
                  <ProcessSteps items={view.process.items} />
                </div>
              </div>
            </section>

            {/* Technology: what each tool is for, or the stack as tiles */}
            {(view.tech?.length || view.stack.length > 0) && (
              <section className={`${section} bg-white text-black`}>
                <div className={`container-x grid gap-10 lg:grid-cols-12 lg:gap-16 ${pad}`}>
                  <h2 className={`${h2} lg:col-span-4`}>Technology we use</h2>
                  {view.tech?.length ? (
                    <dl className="border-t border-black/15 lg:col-span-8">
                      {view.tech.map((t) => (
                        <div key={t.name} className="grid gap-1 border-b border-black/10 py-6 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-8">
                          <dt className="text-lg font-semibold text-[#0b5f5c]">{t.name}</dt>
                          <dd className="text-base leading-relaxed text-black/65">{t.use}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <ul className="flex flex-wrap content-start gap-2.5 lg:col-span-8">
                      {view.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-black/12 px-5 py-2.5 text-base font-medium transition-colors duration-300 hover:border-[#0d7a76] hover:bg-[#0d7a76] hover:text-white"
                        >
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
              <section id="standards" className={`${section} bg-[#f4f8f8] text-black`}>
                <div className={`container-x ${pad}`}>
                  <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
                    <h2 className={`${h2} lg:col-span-6`}>Security & compliance we build to</h2>
                    <p className="max-w-[62ch] text-lg leading-relaxed text-black/70 lg:col-span-5 lg:col-start-8 lg:pt-3">
                      Security and compliance are planned in from the first sprint: architecture, data handling, testing and
                      release. These are the standards that usually apply to this kind of work. Where a formal audit or
                      certification is needed, we prepare your product and documentation for it.
                    </p>
                  </div>
                  <ul className={`mt-14 grid gap-3 sm:grid-cols-2 lg:mt-20 ${standardCols}`}>
                    {standards.map((s) => (
                      // On hover the card lifts with a teal edge, and its icon fills with teal
                      <li
                        key={s.name}
                        className={`group relative isolate overflow-hidden rounded-2xl border border-black/[0.07] bg-white p-7 transition-[translate,border-color,box-shadow] duration-500 ${ease} hover:-translate-y-1.5 hover:border-[#0d7a76]/30 hover:shadow-[0_24px_50px_-24px_rgba(13,122,118,0.45)]`}
                      >
                        {/* A soft teal light rises from the bottom of the card */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 translate-y-full bg-[radial-gradient(ellipse_at_50%_100%,rgba(13,122,118,0.14),transparent_70%)] opacity-0 transition-[translate,opacity] duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                        />
                        <span className="grid h-12 w-12 place-items-center rounded-full bg-[#e6f1f0] text-[#0d7a76] transition-[background-color,color,scale,rotate] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-[#0d7a76] group-hover:text-white">
                          <s.icon size={22} strokeWidth={1.6} aria-hidden="true" />
                        </span>
                        <h3 className="mt-8 text-lg font-semibold transition-colors duration-300 group-hover:text-[#0b5f5c]">{s.name}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-black/65">{s.how}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* Related work */}
            {related.length > 0 && (
              <section id="work" className={`${section} bg-white text-black`}>
                <div className={`container-x ${pad}`}>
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
                  <ul className={`mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 ${related.length >= 3 ? "lg:grid-cols-3" : ""}`}>
                    {related.map(({ project, text }) => (
                      <li key={project.slug}>
                        <Link
                          href={`/portfolio/${project.slug}`}
                          className="group block rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d7a76]"
                        >
                          <div className="relative aspect-[4/3] overflow-hidden rounded-[22px]" style={{ backgroundColor: project.stage ?? "#0b2326" }}>
                            <Image
                              src={project.image}
                              alt={`${project.title} project`}
                              fill
                              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                              className={`transition-transform duration-700 ${ease} group-hover:scale-[1.04] ${
                                project.fit === "browser" ? "object-cover object-top" : project.fit === "contain" ? "object-contain p-[8%]" : "object-cover"
                              }`}
                            />
                          </div>
                          <div className="mt-6 flex items-start justify-between gap-4">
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
                <div className={`container-x grid gap-10 border-t border-black/10 lg:grid-cols-12 lg:gap-16 ${pad}`}>
                  <h2 className={`lg:col-span-4 ${h2}`}>Frequently asked questions</h2>
                  <div className="divide-y divide-black/10 border-y border-black/10 lg:col-span-8">
                    {view.faqs.map((f) => (
                      <details key={f.q} className="group py-6">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold sm:text-xl [&::-webkit-details-marker]:hidden">
                          {f.q}
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-black/10 text-[#0d7a76] transition-[rotate,background-color,color] duration-300 group-open:rotate-45 group-open:bg-[#0d7a76] group-open:text-white">
                            <Plus size={18} aria-hidden="true" />
                          </span>
                        </summary>
                        <p className="mt-3 max-w-[65ch] pr-12 text-base leading-relaxed text-black/70">{f.a}</p>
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
