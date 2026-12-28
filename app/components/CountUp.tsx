"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/app/lib/gsap";

/**
 * A figure such as "50+" that counts up from 0 when it scrolls into view, and again
 * after you scroll back above it. Text around the number stays as it is. The page is
 * sent with the final figure, which is also what screen readers and "reduce motion" get.
 */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      const [, before, digits, after] = value.match(/^(\D*)(\d+)(.*)$/) ?? [];
      if (!el || !digits) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const count = { n: 0 };
        const show = () => (el.textContent = `${before}${Math.round(count.n)}${after}`);
        show();
        const tween = gsap.to(count, { n: Number(digits), duration: 1.8, ease: "power2.out", paused: true, onUpdate: show });

        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) tween.play();
            else if (entry.boundingClientRect.top > 0) {
              // Below the screen again: ready for the next time it comes in
              tween.pause(0);
              count.n = 0;
              show();
            }
          },
          { rootMargin: "0px 0px -10% 0px" },
        );
        observer.observe(el);
        return () => {
          observer.disconnect();
          el.textContent = value;
        };
      });
      return () => mm.revert();
    },
    { dependencies: [value] },
  );

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true">{value}</span>
    </>
  );
}
