import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CallToAction from "./CallToAction";
import Faq from "./Faq";
import Footer from "./Footer";
import IndustryWork from "./IndustryWork";
import StepsSection from "./StepsSection";
import ScrollReveal from "./ScrollReveal";
import ServiceHero, { type HeroLink } from "./ServiceHero";
import PointList from "./project/PointList";
import { h2, pad } from "./service/styles";
import { companyLinks, industriesMenu } from "../lib/navMenus";
import type { ServiceDesign } from "../lib/serviceDesigns";
import { pageHref, pagesIn, type Block, type InfoPage, type Section } from "../lib/sitePages";

/* Renders any page from app/lib/sitePages.ts: a hero, then its blocks in order. */

/** Each section of the site has its own hero, the same on all of its pages */
const heroes: Record<Section, { label: string; design: ServiceDesign["hero"] }> = {
  services: { label: "Services", design: { tone: "dark", links: "row" } },
  process: { label: "Ways to work with us", design: { tone: "grid", links: "cards" } },
  company: { label: "Company pages", design: { tone: "light", links: "row" } },
  resources: { label: "Resources", design: { tone: "corners", links: "pills" } },
  legal: { label: "Legal pages", design: { tone: "light", links: "pills" } },
};

function sectionLinks({ section, slug }: InfoPage): HeroLink[] {
  if (section === "company") return companyLinks(`/company/${slug}`);
  return pagesIn(section).map((p) => ({ name: p.label, text: p.description, href: pageHref(p), current: p.slug === slug }));
}

const sectionId = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "intro":
      return (
        <section className="bg-white text-black">
          <div className={`container-x grid gap-10 lg:grid-cols-12 lg:gap-16 ${pad}`}>
            <div className="lg:col-span-5">
              <h2 className={h2}>{block.heading}</h2>
            </div>
            <div className="lg:col-span-7 lg:pt-2">
              {block.paragraphs.map((p) => (
                <p key={p} className="mb-6 text-lg leading-relaxed text-black/75 last:mb-0 lg:text-[22px] lg:leading-[1.55]">
                  {p}
                </p>
              ))}
              {block.points && <PointList items={block.points} className="mt-10" />}
            </div>
          </div>
        </section>
      );

    case "cards": {
      // Rows are always full: three columns when the number of cards allows it, two otherwise
      const columns = block.items.length % 3 === 0 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2";
      const fillsTablet = block.items.length % 2 === 1 ? "sm:last:col-span-2 lg:last:col-span-1" : "";
      return (
        <section className="bg-[#f4f8f8] text-black">
          <div className={`container-x ${pad}`}>
            <h2 className={`max-w-[820px] ${h2}`}>{block.heading}</h2>
            {block.text && <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-black/70">{block.text}</p>}
            <ul className={`mt-12 grid gap-px overflow-hidden rounded-[24px] border border-black/10 bg-black/10 lg:mt-16 ${columns}`}>
              {block.items.map((item) => {
                // An industry has an icon and its own page; other cards are plain text
                const industry = industriesMenu.items.find(({ title }) => title === item.title);
                const card = (
                  <>
                    {industry && (
                      <span className="mb-8 flex items-center justify-between text-[#0d7a76]">
                        <industry.icon size={30} strokeWidth={1.5} aria-hidden="true" />
                        <ArrowUpRight size={22} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    )}
                    <h3 className="text-2xl font-semibold leading-tight tracking-[-0.015em]">{item.title}</h3>
                    <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-black/70">{item.text}</p>
                  </>
                );
                return (
                  <li key={item.title} className={`bg-white ${fillsTablet}`}>
                    {industry ? (
                      <Link href={industry.href} className="group block h-full p-8 transition-colors duration-300 hover:bg-[#eef6f5] focus-visible:-outline-offset-2 focus-visible:outline-[#0d7a76] lg:p-10">
                        {card}
                      </Link>
                    ) : (
                      <div className="p-8 lg:p-10">{card}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      );
    }

    case "steps":
      return <StepsSection heading={block.heading} text={block.text} items={block.items} />;

    case "work":
      return <IndustryWork heading={block.heading} text={block.text} items={block.items} />;

    case "chips":
      return (
        <section className="bg-white text-black">
          <div className={`container-x ${pad}`}>
            <h2 className={`max-w-[820px] ${h2}`}>{block.heading}</h2>
            {block.text && <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-black/70">{block.text}</p>}
            <dl className="mt-12 border-b border-black/12 lg:mt-16">
              {block.groups.map((group) => (
                <div key={group.title} data-reveal className="grid gap-4 border-t border-black/12 py-8 lg:grid-cols-12 lg:gap-16 lg:py-10">
                  <dt className="text-lg font-medium text-[#0d7a76] lg:col-span-4">{group.title}</dt>
                  <dd className="lg:col-span-8">
                    <span className="flex flex-wrap gap-x-8 gap-y-2 text-2xl font-semibold leading-tight tracking-[-0.02em] lg:gap-x-10 lg:text-[32px]">
                      {group.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      );

    case "faqs":
      return <Faq items={block.items} heading={block.heading} id={sectionId(block.heading)} />;

    case "legal":
      return (
        <section className="bg-white text-black">
          <div className={`container-x grid gap-12 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-20 ${pad}`}>
            <nav aria-label="On this page" className="self-start lg:sticky lg:top-10">
              <p className="text-base text-black/65">Last updated: {block.updated}</p>
              <ul className="mt-6 border-l border-black/15">
                {block.sections.map((s) => (
                  <li key={s.heading}>
                    <a
                      href={`#${sectionId(s.heading)}`}
                      className="-ml-px block border-l-2 border-transparent py-2 pl-5 text-base text-black/80 transition-colors hover:border-[#0d7a76] hover:text-[#0d7a76]"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="max-w-[760px]">
              {block.sections.map((s) => (
                <section key={s.heading} id={sectionId(s.heading)} className="mb-14 scroll-mt-10 last:mb-0">
                  <h2 className="text-[26px] font-semibold leading-tight tracking-[-0.02em] lg:text-[32px]">{s.heading}</h2>
                  {s.paragraphs.map((p) => (
                    <p key={p} className="mt-4 text-lg leading-relaxed text-black/75">
                      {p}
                    </p>
                  ))}
                  {s.points && (
                    <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-relaxed text-black/75 marker:text-[#0d7a76]">
                      {s.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                  )}
                </section>
              ))}
              <Link href="/contact#contact-form" className="mt-8 inline-flex items-center gap-2 text-lg font-medium text-[#0d7a76] underline underline-offset-[6px]">
                Go to the contact page <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      );
  }
}

export default function InfoPageView({ page }: { page: InfoPage }) {
  const { hero, blocks, section } = page;
  const { label, design } = heroes[section];
  const legal = section === "legal";

  return (
    <>
      <main>
        <ServiceHero
          title={hero.title}
          intro={hero.text}
          linksLabel={label}
          links={sectionLinks(page)}
          design={design}
          actions={
            legal
              ? []
              : [
                  { label: hero.action ?? "Start Your Project", href: "/contact#contact-form" },
                  { label: "Book a Strategy Call", href: "/schedule-meeting" },
                ]
          }
        />
        <ScrollReveal auto>
          {blocks.map((block, i) => (
            <BlockView key={i} block={block} />
          ))}
          {!legal && (
            <div className="bg-white pt-12 lg:pt-16">
              <CallToAction />
            </div>
          )}
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
