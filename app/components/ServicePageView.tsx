import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Plus, X } from "lucide-react";
import CallToAction from "./CallToAction";
import Footer from "./Footer";
import ServiceHero from "./ServiceHero";
import ScrollReveal from "./ScrollReveal";
import { projects } from "../lib/projects";
import type { Point } from "../lib/servicePages";
import { pageHref, pagesIn, steps } from "../lib/sitePages";

/*
  One template for service and sub-service pages: overview and who it is for,
  the problems, what the client gets, how we deliver, technology, what we
  build, related projects, FAQs, ways to work with us, then the call to action.
  Content comes from servicePages.ts, subServicePages.ts and lib/details/.
  Light sections alternate white and pale teal in the order they appear.
*/

export type ServiceView = {
  /** Breadcrumb trail in the hero; the last one is this page */
  crumbs: { label: string; href?: string }[];
  /** Service name (for its icon), and the sub-service name on sub-service pages */
  service: string;
  sub?: string;
  heading: string;
  intro: string;
  challenges: Point[];
  benefits: Point[];
  /** Sub-services: on a service page all of them, on a sub-service page the others */
  build: { title: string; items: { name: string; text: string; href?: string }[]; link?: { label: string; href: string } };
  stack: string[];
  related: { slug: string; text: string }[];
  overview?: string;
  audience?: Point[];
  /** Delivery steps for this service; the general process is used when missing */
  process?: Point[];
  /** Technology with what it is used for; shown as its own section */
  tech?: { name: string; use: string }[];
  faqs?: { q: string; a: string }[];
};

const heading = "text-balance text-3xl font-medium leading-tight tracking-[-0.01em] sm:text-4xl lg:text-5xl";

const darkBg =
  "radial-gradient(ellipse 50% 70% at 100% 0%, rgba(13,122,118,0.35) 0%, rgba(13,122,118,0) 100%)," +
  "linear-gradient(160deg, #041111 0%, #061a1a 55%, #072321 100%)";

/** Splits a paragraph after its first sentence */
function firstSentence(text: string): [string, string] {
  const i = text.search(/[.!?]\s/);
  return i < 0 ? [text, ""] : [text.slice(0, i + 1), text.slice(i + 2)];
}

// Engagement models that have their own page under /process
const ENGAGEMENTS = ["fixed-cost-project", "talent-on-demand", "product-engineering"];

export default function ServicePageView({ view }: { view: ServiceView }) {
  const related = view.related
    .map((r) => ({ ...r, project: projects.find((p) => p.slug === r.slug) }))
    .filter((r): r is typeof r & { project: NonNullable<typeof r.project> } => Boolean(r.project));
  const engagements = pagesIn("process").filter((p) => ENGAGEMENTS.includes(p.slug));
  const process = view.process
    ? { heading: "How we deliver", text: "", items: view.process }
    : { heading: "How we work", text: steps.build.text, items: steps.build.items };

  // White and pale teal take turns down the page
  let light = 0;
  const tone = () => (light++ % 2 === 0 ? "bg-[#f2f7f7]" : "bg-white");

  return (
    <>
      <main>
        <ServiceHero
          crumbs={view.crumbs}
          service={view.service}
          sub={view.sub}
          heading={view.heading}
          intro={view.intro}
          benefits={view.benefits}
          steps={process.items}
          tech={view.tech?.map((t) => t.name) ?? view.stack}
        />

        <ScrollReveal auto>
          {/* Overview: one large statement, first sentence in full ink, the rest quieter */}
          {view.overview && (
            <section className="bg-white text-black">
              <div className="container-x py-16 lg:py-28">
                <h2 className="sr-only">Overview</h2>
                <p className="max-w-[1080px] text-balance text-[26px] font-medium leading-[1.3] tracking-[-0.02em] sm:text-[32px] lg:text-[40px]">
                  {firstSentence(view.overview)[0]}{" "}
                  <span className="text-black/40">{firstSentence(view.overview)[1]}</span>
                </p>
                {view.audience && view.audience.length > 0 && (
                  <div className="mt-14 grid gap-8 border-t border-black/10 pt-8 lg:grid-cols-12 lg:gap-12">
                    <h3 className="text-base font-medium text-[#0d7a76] lg:col-span-3">Who it&apos;s for</h3>
                    <ul className="grid gap-8 sm:grid-cols-3 sm:gap-0 lg:col-span-9">
                      {view.audience.map((a, i) => (
                        <li key={a.title} className={i > 0 ? "sm:border-l sm:border-black/10 sm:pl-8" : "sm:pr-8"}>
                          <p className="text-lg font-medium">{a.title}</p>
                          <p className="mt-1.5 text-[15px] leading-relaxed text-black/60">{a.text}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Before and after: the problems on the left, what changes on the right */}
          <section className="text-white" style={{ background: darkBg }}>
            <div className="container-x grid gap-12 py-16 lg:grid-cols-2 lg:gap-0 lg:py-24">
              <div className="lg:pr-14">
                <h2 className={heading}>Challenges we solve</h2>
                <ul className="mt-10">
                  {view.challenges.map((c) => (
                    <li key={c.title} className="flex gap-4 border-t border-white/12 py-6 last:border-b">
                      <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/15 text-white/45">
                        <X size={14} strokeWidth={2.25} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-xl font-medium text-white/90">{c.title}</h3>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-[#93b5b4]">{c.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[28px] border border-[#3aa9a6]/25 bg-[linear-gradient(160deg,rgba(13,122,118,0.22),rgba(13,122,118,0.05))] p-7 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)] sm:p-10 lg:ml-2">
                <h2 className={heading}>What you get</h2>
                <ul className="mt-10">
                  {view.benefits.map((b) => (
                    <li key={b.title} className="flex gap-4 border-t border-white/12 py-6 first:border-t-0 first:pt-0">
                      <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-[#062222]">
                        <Check size={15} strokeWidth={2.75} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-xl font-medium">{b.title}</h3>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-[#c3dcdb]">{b.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* How we deliver: the stages on one line, joined by a rule */}
          {(() => {
            const bg = tone();
            return (
          <section className={`${bg} text-black`}>
            <div className="container-x py-16 lg:py-24">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
                <h2 className={heading}>{process.heading}</h2>
                {process.text && <p className="max-w-[46ch] text-base leading-relaxed text-black/65">{process.text}</p>}
              </div>
              <ol className="relative mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                <span aria-hidden="true" className="absolute left-0 right-0 top-5 hidden h-px bg-[#0d7a76]/25 lg:block" />
                {process.items.map((step, i) => (
                  <li key={step.title} className="relative">
                    <span className={`relative grid h-10 w-10 place-items-center rounded-full border border-[#0d7a76]/30 ${bg} text-sm font-semibold tabular-nums text-[#0d7a76]`}>
                      {i + 1}
                    </span>
                    <h3 className="mt-5 text-xl font-medium">{step.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-black/65">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
            );
          })()}

          {/* Technology we use: a spec sheet, tool on the left and what it does on the right */}
          {view.tech && view.tech.length > 0 && (
            <section className={`${tone()} text-black`}>
              <div className="container-x grid gap-10 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
                <h2 className={`lg:col-span-4 ${heading}`}>Technology we use</h2>
                <dl className="border-t border-black/15 lg:col-span-8">
                  {view.tech.map((t) => (
                    <div key={t.name} className="grid gap-1 border-b border-black/10 py-5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-8">
                      <dt className="text-lg font-medium text-[#0b5f5c]">{t.name}</dt>
                      <dd className="text-base leading-relaxed text-black/65">{t.use}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          )}

          {/* What we build, and the stack behind it */}
          {view.build.items.length > 0 && (
            <section className={`${tone()} text-black`}>
              <div className="container-x grid gap-12 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
                <div className="lg:col-span-4">
                  <h2 className={heading}>{view.build.title}</h2>
                  {view.build.link && (
                    <Link
                      href={view.build.link.href}
                      className="group/back mt-5 inline-flex items-center gap-2 text-base font-medium text-[#0d7a76] underline-offset-[6px] hover:underline"
                    >
                      {view.build.link.label}
                      <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover/back:translate-x-1" />
                    </Link>
                  )}
                  {view.stack.length > 0 && (
                    <div className="mt-8">
                      <p className="text-sm font-medium text-[#0d7a76]">Built with</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {view.stack.map((tech) => (
                          <li key={tech} className="rounded-full border border-[#0d7a76]/20 bg-white px-3.5 py-1.5 text-sm text-black/80">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <ul className="grid border-t border-black/10 sm:grid-cols-2 sm:gap-x-10 lg:col-span-8">
                  {view.build.items.map((s) => (
                    <li key={s.name} className="border-b border-black/10">
                      {s.href ? (
                        <Link href={s.href} className="group/sub block py-6">
                          <span className="flex items-center justify-between gap-3 text-lg font-medium transition-colors group-hover/sub:text-[#0d7a76]">
                            {s.name}
                            <ArrowUpRight
                              size={18}
                              aria-hidden="true"
                              className="shrink-0 text-black/30 transition-all duration-200 group-hover/sub:-translate-y-0.5 group-hover/sub:translate-x-0.5 group-hover/sub:text-[#0d7a76]"
                            />
                          </span>
                          <span className="mt-1.5 block text-[15px] leading-relaxed text-black/60">{s.text}</span>
                        </Link>
                      ) : (
                        <div className="py-6">
                          <h3 className="text-lg font-medium">{s.name}</h3>
                          <p className="mt-1.5 text-[15px] leading-relaxed text-black/60">{s.text}</p>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* Related work */}
          {related.length > 0 && (
            <section className={`${tone()} text-black`}>
              <div className="container-x py-16 lg:py-24">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
                  <h2 className={heading}>Related work</h2>
                  <Link
                    href="/portfolio"
                    className="group/all inline-flex shrink-0 items-center gap-2 text-base font-medium text-[#0d7a76] underline-offset-[6px] hover:underline"
                  >
                    View all projects
                    <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover/all:-translate-y-0.5 group-hover/all:translate-x-0.5" />
                  </Link>
                </div>
                <ul className={`mt-10 grid gap-6 sm:grid-cols-2 ${related.length >= 3 ? "lg:grid-cols-3" : ""}`}>
                  {related.map(({ project, text }) => (
                    <li key={project.slug}>
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="group block rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d7a76]"
                      >
                        <div
                          className="relative h-[260px] overflow-hidden rounded-[22px] sm:h-[300px]"
                          style={{ backgroundColor: project.stage ?? "#0b2326" }}
                        >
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
                            <h3 className="mt-1 text-xl font-medium transition-colors group-hover:text-[#0d7a76]">{project.title}</h3>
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
            <section className={`${tone()} text-black`}>
              <div className="container-x grid gap-10 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
                <h2 className={`lg:col-span-4 ${heading}`}>Frequently asked questions</h2>
                <div className="divide-y divide-black/10 border-y border-black/10 lg:col-span-8">
                  {view.faqs.map((f) => (
                    <details key={f.q} className="group py-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                        {f.q}
                        <Plus size={20} aria-hidden="true" className="shrink-0 text-[#0d7a76] transition-transform duration-300 group-open:rotate-45" />
                      </summary>
                      <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-black/70">{f.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Ways to work with us: the engagement models, each with its own page */}
          {engagements.length > 0 && (
            <section className="text-white" style={{ background: darkBg }}>
              <div className="container-x py-16 lg:py-24">
                <h2 className={heading}>Ways to work with us</h2>
                <ul className="mt-12 grid border-t border-white/15 md:grid-cols-3">
                  {engagements.map((e, i) => (
                    <li key={e.slug} className={`border-b border-white/15 md:border-b-0 ${i > 0 ? "md:border-l" : ""}`}>
                      <Link
                        href={pageHref(e)}
                        className="group flex h-full flex-col py-8 transition-colors duration-300 hover:bg-white/[0.03] md:px-8 md:first:pl-0"
                      >
                        <h3 className="text-2xl font-medium transition-colors group-hover:text-accent">{e.label}</h3>
                        <p className="mt-3 text-[15px] leading-relaxed text-[#a9c8c7]">{e.description}</p>
                        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-accent">
                          Learn more
                          <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* CallToAction has no top padding of its own */}
          <div className="bg-white pt-12 lg:pt-16">
            <CallToAction />
          </div>
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
