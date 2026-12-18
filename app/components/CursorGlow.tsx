"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/app/lib/gsap";

/** Soft teal light that follows the mouse and grows over links and buttons. Not on touch screens. */
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const glow = ref.current;
    const mm = gsap.matchMedia();

    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set(glow, { xPercent: -50, yPercent: -50 });
      const moveX = gsap.quickTo(glow, "x", { duration: 0.5, ease: "power3" });
      const moveY = gsap.quickTo(glow, "y", { duration: 0.5, ease: "power3" });
      let shown = false;
      let large = false;

      const onMove = (e: PointerEvent) => {
        if (!shown) {
          // Start at the mouse instead of flying in from the corner
          shown = true;
          moveX(e.clientX, e.clientX);
          moveY(e.clientY, e.clientY);
          gsap.to(glow, { opacity: 1, duration: 0.4 });
        }
        moveX(e.clientX);
        moveY(e.clientY);
        const over = e.target instanceof Element && !!e.target.closest("a, button");
        if (over !== large) {
          large = over;
          gsap.to(glow, { scale: over ? 1.5 : 1, duration: 0.4, ease: "power2.out" });
        }
      };
      const onLeave = () => {
        shown = false;
        gsap.to(glow, { opacity: 0, duration: 0.4 });
      };

      window.addEventListener("pointermove", onMove);
      document.documentElement.addEventListener("pointerleave", onLeave);
      return () => {
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      };
    });

    return () => mm.revert();
  });

  return <div ref={ref} aria-hidden="true" className="cursor-glow" />;
}
