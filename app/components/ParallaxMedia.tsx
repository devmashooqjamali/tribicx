"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/app/lib/gsap";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Open the frame from a smaller window when the page loads (for the hero photo) */
  reveal?: boolean;
  /** How far (% of its height) the photo drifts while the frame crosses the screen */
  shift?: number;
};

/**
 * A photo frame whose picture drifts a little slower than the page as you scroll.
 * The picture is scaled up slightly so the drift never shows an edge.
 * With `reveal`, the frame first opens from a smaller rounded window.
 * People who turned on "reduce motion" get the still photo.
 */
export default function ParallaxMedia({ children, className, reveal = false, shift = 10 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const frame = ref.current;
      const inner = frame?.firstElementChild as HTMLElement | null;
      if (!frame || !inner) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const base = 1 + shift / 100;
        if (reveal) {
          gsap.fromTo(
            frame,
            { clipPath: "inset(14% 12% 14% 12% round 28px)" },
            { clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 1.6, ease: "expo.out", delay: 0.3, clearProps: "clipPath" },
          );
          gsap.fromTo(inner, { scale: base + 0.22 }, { scale: base, duration: 1.9, ease: "expo.out", delay: 0.3 });
        } else {
          gsap.set(inner, { scale: base });
        }
        gsap.fromTo(
          inner,
          { yPercent: -shift / 2 },
          {
            yPercent: shift / 2,
            ease: "none",
            scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} data-no-reveal className={className}>
      <div className="absolute inset-0 will-change-transform">{children}</div>
    </div>
  );
}
