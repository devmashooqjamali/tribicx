"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/app/lib/gsap";

/**
 * A small teal dot on the pointer with a ring that trails just behind it.
 * The ring grows over links and buttons and tightens while the mouse is pressed.
 * Not on touch screens or for reduced-motion users.
 */
export default function CursorRing() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;
    const mm = gsap.matchMedia();

    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });
      const dotX = gsap.quickTo(dot, "x", { duration: 0.02, ease: "power3" });
      const dotY = gsap.quickTo(dot, "y", { duration: 0.02, ease: "power3" });
      const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
      const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });
      let shown = false;

      const onMove = (e: PointerEvent) => {
        if (!shown) {
          // Start at the mouse instead of flying in from the corner
          shown = true;
          dotX(e.clientX, e.clientX);
          dotY(e.clientY, e.clientY);
          ringX(e.clientX, e.clientX);
          ringY(e.clientY, e.clientY);
          gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
        }
        dotX(e.clientX);
        dotY(e.clientY);
        ringX(e.clientX);
        ringY(e.clientY);
        const over = e.target instanceof Element && !!e.target.closest("a, button, [role='button'], summary, input, textarea, select, label");
        ring.classList.toggle("is-hover", over);
        dot.classList.toggle("is-hover", over);
      };
      const onDown = () => ring.classList.add("is-down");
      const onUp = () => ring.classList.remove("is-down");
      const onLeave = () => {
        shown = false;
        gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerdown", onDown);
      window.addEventListener("pointerup", onUp);
      document.documentElement.addEventListener("pointerleave", onLeave);
      return () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointerup", onUp);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      };
    });

    return () => mm.revert();
  });

  return (
    <>
      <div ref={ringRef} aria-hidden="true" className="cursor-ring" />
      <div ref={dotRef} aria-hidden="true" className="cursor-dot" />
    </>
  );
}
