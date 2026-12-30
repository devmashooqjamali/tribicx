"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import ScrollButton from "./ScrollButton";

/**
 * Smooth, eased page scrolling with Lenis (https://lenis.dev) on the whole site.
 * GSAP's ticker drives Lenis, and every Lenis scroll updates ScrollTrigger, so pinned
 * and scroll-linked sections (like the services stack) move in step with the smooth scroll.
 * People who ask their system for reduced motion get normal scrolling.
 */
export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      // Lower is smoother and floatier: each frame moves 9% of the way to the target
      lerp: 0.09,
      wheelMultiplier: 0.9,
      // Touch keeps the phone's own scrolling, which already feels native
      syncTouch: false,
      anchors: true,
      // Panels with their own scrollbar (menus, lists) keep scrolling on their own
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    // Without this, GSAP would jump ahead after a slow frame and the scroll would stutter
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = (target: "top" | "bottom") =>
    lenisRef.current?.scrollTo(target, { duration: 1.4, immediate: matchMedia("(prefers-reduced-motion: reduce)").matches });

  return <ScrollButton onScroll={scrollTo} />;
}
