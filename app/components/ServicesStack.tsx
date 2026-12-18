"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/app/lib/gsap";
import {
  ArcsGraphic,
  BoxesGraphic,
  LayersGraphic,
  PeaksGraphic,
  WavesGraphic,
} from "./ServiceGraphics";

const cardText =
  "We design digital products from early concepts to scalable systems. Combining product strategy, UX and interface design, we help startups and established companies turn complex ideas into clear, usable experiences.";

const cards = [
  { title: "Digital Product Design", text: cardText, Graphic: LayersGraphic },
  { title: "Digital Product Design", text: cardText, Graphic: ArcsGraphic },
  { title: "Digital Product Design", text: cardText, Graphic: BoxesGraphic },
  { title: "Digital Product Design", text: cardText, Graphic: PeaksGraphic },
  { title: "Digital Product Design", text: cardText, Graphic: WavesGraphic },
];

/** Scroll distance (in viewport heights) spent on each card before the next one opens */
const SCROLL_PER_CARD = 0.6;

/**
 * Stacked service cards, like cuberto.com "What we do":
 * on desktop the stack sticks to the screen while you scroll, and the scroll
 * position decides which card is open (black, with text and graphic).
 * The others stay closed and light grey, showing only their number and title.
 * Short laptop screens get a more compact stack, so it always fits the window.
 * On mobile every card is simply open, with no pinning.
 */
export default function ServicesStack() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);

  // 1) Pin only on desktop, and not for people who turned on "reduce motion"
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (min-height: 520px) and (prefers-reduced-motion: no-preference)", () => {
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
        onUpdate: (self) =>
          setActive(Math.min(cards.length - 1, Math.floor(self.progress * cards.length))),
      });
      // The page just got taller, so every ScrollTrigger must measure again
      ScrollTrigger.refresh();
    },
    { dependencies: [pinned], scope: wrapRef, revertOnUpdate: true },
  );

  return (
    <div
      ref={wrapRef}
      data-no-reveal
      className="mt-12"
      style={
        pinned
          ? { height: `${100 + (cards.length - 1) * SCROLL_PER_CARD * 100}vh` }
          : undefined
      }
    >
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center" : ""}>
        <div className="flex flex-col gap-4 short:gap-2.5">
          {cards.map((card, i) => {
            const open = !pinned || i === active;
            return (
              <article
                key={i}
                className={`relative overflow-hidden rounded-3xl px-8 transition-colors duration-500 md:px-10 ${
                  open ? "bg-black text-white" : "bg-[#eeeeee] text-black"
                }`}
              >
                {/* Graphic: only visible on the open card */}
                <div
                  className={`pointer-events-none absolute inset-y-0 right-0 hidden aspect-[420/350] transition-opacity duration-500 md:block ${
                    open ? "opacity-40 lg:opacity-100" : "opacity-0"
                  }`}
                >
                  <card.Graphic />
                </div>

                <div className="relative z-10 py-7 short:py-4">
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`text-sm font-medium transition-opacity duration-500 ${
                        open ? "opacity-60" : "opacity-20"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-2xl font-medium md:text-4xl lg:text-[44px] short:text-[28px]">{card.title}</h3>
                  </div>

                  {/* Accordion: grid row animates between 0fr (closed) and 1fr (open) */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p
                        className={`max-w-[730px] pb-4 pt-6 text-lg leading-snug text-white/80 transition-opacity duration-500 md:pl-9 md:text-2xl short:pb-2 short:pt-3 short:text-lg ${
                          open ? "opacity-100 delay-150" : "opacity-0"
                        }`}
                      >
                        {card.text}
                      </p>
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
