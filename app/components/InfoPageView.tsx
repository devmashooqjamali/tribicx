import { Check, Plus } from "lucide-react";
import CallToAction from "./CallToAction";
import Footer from "./Footer";
import PageHero from "./PageHero";
import ScrollReveal from "./ScrollReveal";
import type { Block, InfoPage } from "../lib/sitePages";

/* Renders any page from app/lib/sitePages.ts: a hero, then its blocks in order. */

const eyebrow = "text-lg text-[#0d7a76] md:text-2xl";
const heading = "text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl";

const darkBg =
  "radial-gradient(ellipse 45% 60% at 0% 20%, rgba(13,140,148,0.4) 0%, rgba(13,140,148,0) 100%)," +
  "radial-gradient(ellipse 50% 50% at 100% 100%, rgba(13,120,128,0.3) 0%, rgba(13,120,128,0) 100%)," +
  "linear-gradient(135deg, #040f10 0%, #061919 45%, #072421 75%, #041110 100%)";

function BlockView({ block, tagline }: { block: Block; tagline: string }) {
  switch (block.type) {
    case "intro":
      return (
        <section className="bg-white text-black">
          <div className="container-x grid gap-10 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20 lg:py-20">
            <div>
              <p className={eyebrow}>{tagline}</p>
              <h2 className={`mt-4 ${heading}`}>{block.heading}</h2>
            </div>
            <div>
              {block.paragraphs.map((p) => (
                <p key={p} className="mb-5 text-base leading-relaxed text-black/75 last:mb-0">
                  {p}
                </p>
              ))}
              {block.points && (
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {block.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-base">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#0d7a76] text-white">
                        <Check size={14} strokeWidth={3} aria-hidden="true" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      );

    case "cards":
      return (
        <section className="bg-[#f4f8f8] text-black">
          <div className="container-x py-14 lg:py-20">
            <h2 className={`max-w-[720px] ${heading}`}>{block.heading}</h2>
            {block.text && <p className="mt-5 max-w-[640px] text-base leading-relaxed text-black/70">{block.text}</p>}
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {block.items.map((item, i) => (
                <li
                  key={item.title}
                  className="group rounded-2xl border border-black/8 bg-white p-7 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[#0d7a76]/40 hover:shadow-[0_18px_40px_-20px_rgba(13,122,118,0.45)]"
                >
                  <span className="text-sm font-semibold text-[#0d7a76]">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-xl font-medium">{item.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-black/70">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    case "steps":
      return (
        <section className="text-white" style={{ background: darkBg }}>
          <div className="container-x py-14 lg:py-20">
            <h2 className={`max-w-[720px] ${heading}`}>{block.heading}</h2>
            {block.text && <p className="mt-5 max-w-[640px] text-base leading-relaxed text-white/70">{block.text}</p>}
            <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:[grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
              {block.items.map((item, i) => (
                <li key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-accent/30 bg-gradient-to-b from-[#0f444b] to-[#061a1e] text-sm font-semibold text-accent">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-xl font-medium">{item.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/70">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );

    case "chips":
      return (
        <section className="bg-white text-black">
          <div className="container-x py-14 lg:py-20">
            <h2 className={`max-w-[720px] ${heading}`}>{block.heading}</h2>
            {block.text && <p className="mt-5 max-w-[640px] text-base leading-relaxed text-black/70">{block.text}</p>}
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {block.groups.map((group) => (
                <div key={group.title} className="rounded-2xl border border-black/8 bg-[#f4f8f8] p-7">
                  <h3 className="text-xl font-medium">{group.title}</h3>
                  <ul className="mt-5 flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <li key={item} className="rounded-full border border-[#0d7a76]/25 bg-white px-4 py-2 text-sm">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case "faqs":
      return (
        <section className="bg-white text-black">
          <div className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_1.55fr] lg:gap-12 lg:py-20">
            <div>
              <p className={`${eyebrow} font-bold`}>FAQ</p>
              <h2 className={`mt-4 ${heading}`}>{block.heading}</h2>
            </div>
            <div className="divide-y divide-black/10 border-y border-black/10">
              {block.items.map((item) => (
                <details key={item.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <Plus
                      size={20}
                      aria-hidden="true"
                      className="shrink-0 text-[#0d7a76] transition-transform duration-300 group-open:rotate-45"
                    />
                  </summary>
                  <p className="mt-3 text-base leading-relaxed text-black/70">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      );

    case "legal":
      return (
        <section className="bg-white text-black">
          <div className="container-x py-14 lg:py-20">
            <div className="mx-auto max-w-[820px]">
              <p className="text-sm text-black/55">Last updated: {block.updated}</p>
              {block.sections.map((s, i) => (
                <div key={s.heading} className="mt-10">
                  <h2 className="text-2xl font-medium">
                    {i + 1}. {s.heading}
                  </h2>
                  {s.paragraphs.map((p) => (
                    <p key={p} className="mt-4 text-base leading-relaxed text-black/75">
                      {p}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      );
  }
}

export default function InfoPageView({ page }: { page: InfoPage }) {
  const { hero, blocks } = page;
  return (
    <>
      <main>
        <PageHero
          image={hero.image}
          tagline={hero.tagline}
          title={hero.title}
          text={hero.text}
          wide
          shade
          button={{ label: "Start a Project", href: "/contact#contact-form" }}
          secondButton={{ label: "Book a strategy Call", href: "/schedule-meeting" }}
        />
        <ScrollReveal auto>
          {blocks.map((block, i) => (
            <BlockView key={i} block={block} tagline={hero.tagline} />
          ))}
          <div className="bg-white pt-12 lg:pt-16">
            <CallToAction />
          </div>
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
