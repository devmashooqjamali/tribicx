"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/app/lib/gsap";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** How far (px) each element rises while fading in */
  distance?: number;
};

/**
 * Every element marked `data-reveal` inside fades in and slides up when it scrolls
 * into view. It hides again when you scroll back above it, so it plays again every
 * time you scroll down. Elements that enter together (tagline + heading + text)
 * play one after another.
 */
export default function ScrollReveal({ children, className, distance = 60 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Skip the animation for people who turned on "reduce motion"
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", ref.current);
        const hidden = { autoAlpha: 0, y: distance };
        gsap.set(items, hidden);

        ScrollTrigger.batch(items, {
          start: "top 88%",
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.15,
              overwrite: true,
            }),
          // Scrolled back above it: hide again so it can play on the next scroll down
          onLeaveBack: (batch) =>
            gsap.to(batch, { ...hidden, duration: 0.4, ease: "power2.in", overwrite: true }),
        });
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
