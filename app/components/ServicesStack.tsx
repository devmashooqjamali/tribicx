"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/app/lib/gsap";
import { AiGraphic, ErpGraphic, MarketingGraphic, SaasGraphic, SoftwareGraphic } from "./ServiceGraphics";

const cards = [
  {
    title: "AI Agents & Automation",
    text: "We plug AI into the systems your business already runs on: chatbots, chat assistants and AI agents that answer customers, qualify leads and handle repetitive work around the clock, plus smart automation for your internal workflows.",
    tags: ["AI chatbots", "AI agents", "Smart automation", "Internal systems"],
    Graphic: AiGraphic,
  },
  {
    title: "SaaS Product Development",
    text: "Subscription-based SaaS products with multi-tenant architecture and billing, taken from a first MVP to a platform that scales, with user roles, admin dashboards and analytics on cloud infrastructure and CI/CD built in.",
    tags: ["MVP to scale", "Multi-tenant", "Subscriptions & billing", "Cloud & DevOps"],
    Graphic: SaasGraphic,
  },
  {
    title: "Internal & External Software",
    text: "Internal systems your team runs the business on, like the admin panels we built for Mapalu and House of Play, and external apps your customers use. For Click To Integrate we built both: a customer app, a repairman dashboard and an admin panel as one connected platform.",
    tags: ["Internal systems", "Customer apps & portals", "Admin panels", "Connected platforms"],
    Graphic: SoftwareGraphic,
  },
  {
    title: "CRM & ERP Systems",
    text: "CRMs that capture leads, move deals through your sales pipeline and never miss a follow-up, and ERP that runs inventory, purchasing, HR and finance from one place, like the store, purchase, dispatch and accounts system we built for Impress Engineering.",
    tags: ["Lead management", "Sales pipelines", "Inventory & stock", "Purchasing", "Finance & reporting"],
    Graphic: ErpGraphic,
  },
  {
    title: "Digital Marketing & Growth",
    text: "Brand identities and creatives, plus social media strategy, content, SEO and Google and Meta ad campaigns that grow your audience and turn it into customers, all tracked in clear reports.",
    tags: ["Social media marketing", "Branding & creatives", "SEO", "Google & Meta Ads", "Analytics"],
    Graphic: MarketingGraphic,
  },
];

/** Scroll distance (in viewport heights) spent on each card before the next one opens */
const SCROLL_PER_CARD = 0.6;

/* One easing for every moving part, so the closing and opening cards move as a pair */
const EASE = "ease-[cubic-bezier(0.65,0,0.35,1)]";

/**
 * Stacked service cards: on desktop the stack sticks to the screen while you
 * scroll, and the scroll position decides which card is open (black, with text,
 * tags and its illustration). The others stay closed and light grey; clicking one
 * scrolls to it. Short laptop screens get a more compact stack so it always fits, and
 * very short windows open cards by click instead of pinning. On phones every card is open.
 */
export default function ServicesStack() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stickRef = useRef<HTMLDivElement>(null);
  /* Height of the pinned cards, so the section ends right after them (no empty screen below) */
  const [stickH, setStickH] = useState(0);
  const [active, setActive] = useState(0);
  /*
    pin:   laptops and desktops. The stack sticks and scrolling opens one card after another.
    click: wide but short windows (zoomed in, small laptops), where the pinned stack would not
           fit. One card is open at a time and clicking a title opens it.
    list:  phones. Every card is open, one under the other.
    This no longer depends on "reduce motion": many Windows laptops have animations turned
    off, and they used to fall back to every card open at once.
  */
  const [mode, setMode] = useState<"pin" | "click" | "list">("list");
  const pinned = mode === "pin";

  // 1) Pick the mode from the window size, and update it when the window changes
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(
      {
        pin: "(min-width: 768px) and (min-height: 600px)",
        click: "(min-width: 768px) and (max-height: 599.98px)",
        list: "(max-width: 767.98px)",
      },
      (ctx) => {
        const { pin, click } = ctx.conditions as Record<string, boolean>;
        setMode(pin ? "pin" : click ? "click" : "list");
        return () => setActive(0);
      },
    );
    return () => mm.revert();
  });

  // Track the pinned block height (fonts, resize and short screens change it)
  useEffect(() => {
    const el = stickRef.current;
    if (!pinned || !el) return;
    const ro = new ResizeObserver(() => setStickH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [pinned]);

  // 2) Once the taller wrapper has rendered, map scroll progress to the open card
  useGSAP(
    () => {
      if (!pinned) return;

      ScrollTrigger.create({
        trigger: wrapRef.current,
        start: "top top",
        end: () => `+=${(cards.length - 1) * SCROLL_PER_CARD * window.innerHeight}`,
        onUpdate: (self) => {
          const next = Math.min(cards.length - 1, Math.floor(self.progress * cards.length));
          setActive((prev) => (prev === next ? prev : next));
        },
      });
      // The page just got taller, so every ScrollTrigger must measure again
      ScrollTrigger.refresh();
    },
    { dependencies: [pinned, stickH], scope: wrapRef, revertOnUpdate: true },
  );

  /* Pinned: scroll to the middle of a card's stretch, which opens it. Otherwise just open it. */
  const openCard = (i: number) => {
    if (mode === "click") {
      setActive(i);
      return;
    }
    const el = wrapRef.current;
    if (!el || !pinned) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = (cards.length - 1) * SCROLL_PER_CARD * window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / cards.length) * travel, behavior: "smooth" });
  };

  return (
    <div
      ref={wrapRef}
      data-no-reveal
      className="mt-8 lg:mt-10"
      style={pinned ? { height: `calc(${stickH}px + ${(cards.length - 1) * SCROLL_PER_CARD * 100}vh)` } : undefined}
    >
      <div ref={stickRef} className={pinned ? "sticky top-0 pb-2 pt-[max(24px,6vh)]" : ""}>
        <div className="flex flex-col gap-3.5 short:gap-2">
          {cards.map((card, i) => {
            const open = mode === "list" || i === active;
            return (
              <article
                key={card.title}
                onClick={open ? undefined : () => openCard(i)}
                className={`relative isolate overflow-hidden rounded-[28px] px-7 transition-colors duration-700 sm:px-9 md:px-12 lg:px-14 ${EASE} ${
                  open ? "bg-black text-white" : "cursor-pointer bg-[#efefef] text-black hover:bg-[#e6e6e6]"
                }`}
              >
                {/* Soft teal light behind the open card's illustration */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-20 bottom-[-40%] -z-10 hidden h-[140%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgba(13,122,118,0.45),transparent)] transition-opacity duration-700 md:block ${
                    open ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Illustration: fixed size, so it never re-lays out while the card grows */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-0 right-0 -z-10 hidden h-[300px] w-[360px] transition-[opacity,translate,scale] duration-700 will-change-transform md:block lg:h-[340px] lg:w-[408px] short:h-[230px] short:w-[276px] ${EASE} ${
                    open ? "translate-y-0 scale-100 opacity-40 delay-100 lg:opacity-100" : "translate-y-10 scale-95 opacity-0"
                  }`}
                >
                  <card.Graphic />
                </div>

                <div className="py-7 lg:py-9 short:py-6">
                  <h3 className="flex items-baseline gap-4 md:gap-5">
                    <span
                      className={`text-sm font-medium tabular-nums transition-opacity duration-700 ${open ? "opacity-60" : "opacity-30"}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {mode !== "list" && !open ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openCard(i);
                        }}
                        className="cursor-pointer text-left text-2xl font-medium tracking-[-0.02em] md:text-4xl lg:text-[44px] short:text-[28px]"
                      >
                        {card.title}
                      </button>
                    ) : (
                      <span className="text-2xl font-medium tracking-[-0.02em] md:text-4xl lg:text-[44px] short:text-[28px]">
                        {card.title}
                      </span>
                    )}
                  </h3>

                  {/* Accordion: the grid row animates between 0fr (closed) and 1fr (open) */}
                  <div className={`grid transition-[grid-template-rows] duration-700 ${EASE} ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden" inert={!open}>
                      <div
                        className={`max-w-[680px] pb-2 pt-5 transition-[opacity,translate] duration-500 md:pl-9 lg:pt-6 short:pt-3 ${
                          open ? "translate-y-0 opacity-100 delay-200" : "translate-y-3 opacity-0"
                        }`}
                      >
                        <p className="text-lg leading-snug text-white/80 md:text-[22px] short:text-lg">{card.text}</p>
                        <div className="mt-6 flex flex-wrap items-center gap-2 short:mt-4">
                          {card.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[13px] text-white/80 md:text-sm"
                            >
                              {tag}
                            </span>
                          ))}
                          <Link
                            href="/services"
                            className="group ml-1 inline-flex items-center gap-1 text-sm font-medium text-accent underline-offset-4 hover:underline"
                          >
                            Explore service
                            <ArrowUpRight
                              size={16}
                              aria-hidden="true"
                              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
