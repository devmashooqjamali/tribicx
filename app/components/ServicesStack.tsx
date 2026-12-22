"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/app/lib/gsap";
import { DesignGraphic, MobileGraphic, SaasGraphic, WebAppGraphic, WordPressGraphic } from "./ServiceGraphics";

const cards = [
  {
    title: "SaaS Product Development",
    text: "We take SaaS ideas from a first MVP to a product that scales: user accounts and roles, subscriptions and billing, admin dashboards and analytics, on a cloud setup that grows with your customers.",
    tags: ["MVP to scale", "Subscriptions & billing", "Admin dashboards", "Multi-tenant"],
    Graphic: SaasGraphic,
  },
  {
    title: "Web Application Development",
    text: "Fast, secure web apps built with React, Next.js, Node.js and Laravel. Customer portals, booking systems, internal tools and APIs, engineered to load quickly and stay easy to maintain.",
    tags: ["React & Next.js", "Node.js & Laravel", "APIs & integrations", "Speed & SEO"],
    Graphic: WebAppGraphic,
  },
  {
    title: "Mobile App Development",
    text: "iOS and Android apps built with Flutter and React Native. We handle design, development, testing and the launch on the App Store and Google Play, then keep improving the app after release.",
    tags: ["iOS & Android", "Flutter", "React Native", "Store launch"],
    Graphic: MobileGraphic,
  },
  {
    title: "WordPress Development",
    text: "Custom WordPress websites and WooCommerce stores your team can update without a developer. Bespoke themes, custom plugins and speed tuning that keep your site fast and visible on Google.",
    tags: ["Custom themes", "WooCommerce", "Custom plugins", "Speed & SEO"],
    Graphic: WordPressGraphic,
  },
  {
    title: "UI/UX Design in Figma",
    text: "Research, user flows, wireframes and pixel-perfect interfaces designed in Figma. You get clickable prototypes to test with real users and a design system your developers can build from.",
    tags: ["User research", "Wireframes", "Clickable prototypes", "Design systems"],
    Graphic: DesignGraphic,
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
 * scrolls to it. Short laptop screens get a more compact stack so it always fits.
 * On mobile, and with reduced motion, every card is simply open, with no pinning.
 */
export default function ServicesStack() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);

  // 1) Pin only on desktop, and not for people who turned on "reduce motion"
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)", () => {
      setPinned(true);
      return () => {
        setPinned(false);
        setActive(0);
      };
    });
    return () => mm.revert();
  });

  // 2) Once the taller wrapper has rendered, map scroll progress to the open card
  useGSAP(
    () => {
      if (!pinned) return;

      ScrollTrigger.create({
        trigger: wrapRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const next = Math.min(cards.length - 1, Math.floor(self.progress * cards.length));
          setActive((prev) => (prev === next ? prev : next));
        },
      });
      // The page just got taller, so every ScrollTrigger must measure again
      ScrollTrigger.refresh();
    },
    { dependencies: [pinned], scope: wrapRef, revertOnUpdate: true },
  );

  /* Scroll to the middle of a card's stretch, which opens it */
  const openCard = (i: number) => {
    const el = wrapRef.current;
    if (!el || !pinned) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / cards.length) * travel, behavior: "smooth" });
  };

  return (
    <div
      ref={wrapRef}
      data-no-reveal
      className="mt-10 lg:mt-12"
      style={pinned ? { height: `${100 + (cards.length - 1) * SCROLL_PER_CARD * 100}vh` } : undefined}
    >
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center py-6" : ""}>
        <div className="flex flex-col gap-3.5 short:gap-2">
          {cards.map((card, i) => {
            const open = !pinned || i === active;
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
                    {pinned && !open ? (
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
