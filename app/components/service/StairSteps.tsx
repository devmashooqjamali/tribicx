"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/app/lib/gsap";

type Step = { title: string; text: string };

/** How much lower (px) each card starts than the one before it */
const STEP = 56;

/**
 * Process steps as a row of cards. On desktop they come into view as stairs and
 * line up straight as you scroll, tied to the scrollbar. On smaller screens, and
 * with "reduce motion", they are straight from the start.
 */
export default function StairSteps({ items }: { items: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        // The card inside each li moves; the li itself is faded in by ScrollReveal
        gsap.fromTo(
          "[data-card]",
          { y: (i: number) => i * STEP },
          { y: 0, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 80%", end: "top 35%", scrub: 0.5 } },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <ol ref={ref} className="mt-12 grid gap-4 sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none lg:gap-5">
      {items.map((step, i) => (
        <li key={step.title}>
          <div
            data-card
            className="flex h-full flex-col justify-between gap-10 rounded-[22px] border border-white/15 bg-white/[0.05] p-7 lg:min-h-[290px] lg:p-8"
          >
            <span className="text-lg font-semibold text-accent">Step {i + 1}</span>
            <div>
              <h3 className="text-[25px] font-semibold leading-tight tracking-[-0.015em]">{step.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-white/75">{step.text}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
