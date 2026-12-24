import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import CallToAction from "./CallToAction";
import Footer from "./Footer";
import PageHero from "./PageHero";
import ScrollReveal from "./ScrollReveal";
import { projects } from "../lib/projects";
import { serviceMenu } from "../lib/serviceMenu";
import type { ServicePage } from "../lib/servicePages";

/*
  One service page: the problem it solves, what the client gets, what we build
  and with what, then projects where we did it. Content lives in
  app/lib/servicePages.ts; sub-services and stack come from the services menu.
*/

const heading = "text-balance text-3xl font-medium leading-tight tracking-[-0.01em] sm:text-4xl lg:text-5xl";

const darkBg =
  "radial-gradient(ellipse 50% 70% at 100% 0%, rgba(13,122,118,0.35) 0%, rgba(13,122,118,0) 100%)," +
  "linear-gradient(160deg, #041111 0%, #061a1a 55%, #072321 100%)";

export default function ServicePageView({ page }: { page: ServicePage }) {
  const href = `/services/${page.slug}`;
  // One page can cover more than one menu entry (Graphic Design and Social Media Marketing)
  const menuEntries = serviceMenu.filter((m) => m.href === href);
  const subServices = menuEntries.flatMap((m) => m.subServices);
  const stack = [...new Set(menuEntries.flatMap((m) => m.stack))];
  const related = page.related
    .map((r) => ({ ...r, project: projects.find((p) => p.slug === r.slug) }))
    .filter((r) => r.project);

  return (
    <>
      <main>
        <PageHero
          image={page.image}
          shade
          wide
          tagline={page.label}
          title={page.heading}
          text={page.intro}
          button={{ label: "Start Your Project", href: "/contact#contact-form" }}
          secondButton={{ label: "Book a Strategy Call", href: "/schedule-meeting" }}
        />

        <ScrollReveal auto>
          {/* Challenges: a ruled list on dark, problem on the left, what it costs on the right */}
          <section className="text-white" style={{ background: darkBg }}>
            <div className="container-x grid gap-10 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
              <div className="lg:col-span-4">
                <h2 className={heading}>Challenges we solve</h2>
              </div>
              <ul className="border-t border-white/15 lg:col-span-8">
                {page.challenges.map((c) => (
                  <li
                    key={c.title}
                    className="grid gap-2 border-b border-white/15 py-7 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-10"
                  >
                    <h3 className="text-xl font-medium sm:text-2xl">{c.title}</h3>
                    <p className="text-base leading-relaxed text-[#a9c8c7] sm:pt-1">{c.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* What you get */}
          <section className="bg-white text-black">
            <div className="container-x py-16 lg:py-24">
              <h2 className={heading}>What you get</h2>
              <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-2">
                {page.benefits.map((b) => (
                  <li key={b.title} className="flex gap-5 bg-white p-7 lg:p-9">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#3aa9a6] to-[#0d7a76] text-white shadow-[0_6px_16px_-6px_rgba(13,122,118,0.8)]">
                      <Check size={18} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-xl font-medium">{b.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-black/65">{b.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* What we build and the stack behind it */}
          {subServices.length > 0 && (
            <section className="bg-[#f2f7f7] text-black">
              <div className="container-x grid gap-12 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
                <div className="lg:col-span-4">
                  <h2 className={heading}>What we build</h2>
                  {stack.length > 0 && (
                    <div className="mt-8">
                      <p className="text-sm font-medium text-[#0d7a76]">Built with</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {stack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-full border border-[#0d7a76]/20 bg-white px-3.5 py-1.5 text-sm text-black/80"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <ul className="grid border-t border-black/10 sm:grid-cols-2 sm:gap-x-10 lg:col-span-8">
                  {subServices.map((s) => (
                    <li key={s.name} className="border-b border-black/10 py-6">
                      <h3 className="text-lg font-medium">{s.name}</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-black/60">{s.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* Related work */}
          {related.length > 0 && (
            <section className="bg-white text-black">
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
                    <li key={project!.slug}>
                      <Link
                        href={`/portfolio/${project!.slug}`}
                        className="group block rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d7a76]"
                      >
                        <div
                          className="relative h-[260px] overflow-hidden rounded-[22px] sm:h-[300px]"
                          style={{ backgroundColor: project!.stage ?? "#0b2326" }}
                        >
                          {project!.fit === "contain" ? (
                            <div className="absolute inset-[8%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
                              <Image src={project!.image} alt={`${project!.title} project`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-contain" />
                            </div>
                          ) : (
                            <Image
                              src={project!.image}
                              alt={`${project!.title} project`}
                              fill
                              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                              className={`transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] ${
                                project!.fit === "browser" ? "object-cover object-top" : "object-cover"
                              }`}
                            />
                          )}
                        </div>
                        <div className="mt-5 flex items-start justify-between gap-4">
                          <div>
                            <p className="text-sm text-[#0d7a76]">{project!.kind}</p>
                            <h3 className="mt-1 text-xl font-medium transition-colors group-hover:text-[#0d7a76]">{project!.title}</h3>
                            <p className="mt-2 text-[15px] leading-relaxed text-black/65">{text}</p>
                          </div>
                          <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/10 transition-colors group-hover:border-[#0d7a76] group-hover:bg-[#0d7a76] group-hover:text-white">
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
