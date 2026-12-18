"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/app/lib/gsap";

/**
 * Hero text: fades out and drifts down a little while the hero scrolls away,
 * and comes back when you scroll up. The entrance itself is the CSS class "rise".
 */
export default function HeroFade({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(ref.current, {
          y: 70,
          opacity: 0,
          ease: "power1.in",
          scrollTrigger: { trigger: ref.current, start: 0, end: "bottom top", scrub: 0.4 },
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
